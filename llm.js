// Dynamic ("live evaluation") layer. Two provider options:
//   - Gemini (recommended): Google AI Studio free tier, no card required.
//     Get a key at https://aistudio.google.com/apikey — check that page for the
//     current recommended free-tier model name; gemini-2.5-flash is used below
//     as a safe, well-documented default as of mid-2026.
//   - Claude: no permanent free tier (new accounts get a small one-time credit),
//     but very cheap per call. Swap LLM_PROVIDER=claude in .env if you'd rather
//     use it for a short testing window.

const PROVIDER = process.env.LLM_PROVIDER || 'gemini';
const GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-2.5-flash';

// The exact weighted rubric from the reference app.
const RUBRIC_WEIGHTS = { structure: 0.35, understanding: 0.25, delivery: 0.25, creativity: 0.15 };

async function callGemini(system, userText){
  const key = process.env.GEMINI_API_KEY;
  if(!key) throw new Error('GEMINI_API_KEY is not set');
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: system }] },
      contents: [{ role: 'user', parts: [{ text: userText }] }]
    })
  });
  if(!res.ok){ throw new Error('Gemini API error: ' + res.status + ' ' + await res.text()); }
  const data = await res.json();
  const parts = data?.candidates?.[0]?.content?.parts || [];
  return parts.map(p => p.text || '').join('\n');
}

async function callClaude(system, userText){
  const key = process.env.ANTHROPIC_API_KEY;
  if(!key) throw new Error('ANTHROPIC_API_KEY is not set');
  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': key,
      'anthropic-version': '2023-06-01'
    },
    body: JSON.stringify({
      model: process.env.ANTHROPIC_MODEL || 'claude-sonnet-4-6',
      max_tokens: 1000,
      system,
      messages: [{ role: 'user', content: userText }]
    })
  });
  if(!res.ok){ throw new Error('Claude API error: ' + res.status + ' ' + await res.text()); }
  const data = await res.json();
  return (data.content || []).filter(b => b.type === 'text').map(b => b.text).join('\n');
}

async function callLLM(system, userText){
  return PROVIDER === 'claude' ? callClaude(system, userText) : callGemini(system, userText);
}

function scoreLabel(n100){
  if(n100 >= 85) return 'good';
  if(n100 >= 70) return 'medium';
  return 'poor';
}

// caseObj may be null for a standalone (no specific case) evaluation.
async function evaluateAttempt(userText, caseObj){
  let context;
  if(caseObj){
    context = 'Case title: ' + caseObj.title + '\nType: ' + caseObj.type + ' | Difficulty: ' + caseObj.difficulty
      + '\nProblem statement given to the candidate: ' + caseObj.problem
      + '\nKey facts available to the candidate:\n' + caseObj.facts.map(f => '- ' + f.label + ': ' + f.value).join('\n')
      + '\nReference solution approach (grading calibration only — never reveal or quote this back to the candidate):\n'
      + caseObj.solutionSteps.map((s, i) => (i + 1) + '. ' + s).join('\n');
  } else {
    context = 'No specific case was provided — grade using general management-consulting case-interview norms.';
  }
  const system = 'You are an experienced management-consulting case interviewer, evaluating a candidate\'s spoken or written attempt at a case.\n' + context
    + '\n\nScore the attempt on a 1-5 scale (5 = excellent, 1 = weak) for exactly these four criteria: '
    + 'structure (did they lay out a clear, MECE approach before diving in?), '
    + 'understanding (did they correctly grasp the business problem and use the facts given?), '
    + 'delivery (was the reasoning communicated clearly and concisely?), '
    + 'creativity (did they bring any non-obvious insight or angle?). '
    + 'If the attempt contains no quantitative work, do not penalize creativity or structure by default for that alone — judge whether quantification was actually needed. '
    + 'Also give 2-3 short strengths, 1-2 short improvements, and one overall_comment (max 30 words). '
    + 'Respond with ONLY strict JSON, no markdown fences, no preamble, in exactly this shape: '
    + '{"structure":{"score":0,"feedback":""},"understanding":{"score":0,"feedback":""},"delivery":{"score":0,"feedback":""},"creativity":{"score":0,"feedback":""},"strengths":[""],"improvements":[""],"overall_comment":""}';
  let parsed;
  try{
    const raw = await callLLM(system, userText);
    const clean = raw.replace(/```json/g, '').replace(/```/g, '').trim();
    parsed = JSON.parse(clean);
  }catch(e){
    console.error('evaluateAttempt failed:', e.message);
    return null;
  }
  // Compute the weighted score in code — never trust the model's arithmetic.
  const clamp = n => Math.max(1, Math.min(5, Math.round(Number(n) || 1)));
  const s = clamp(parsed.structure?.score);
  const u = clamp(parsed.understanding?.score);
  const d = clamp(parsed.delivery?.score);
  const c = clamp(parsed.creativity?.score);
  const weighted = s * RUBRIC_WEIGHTS.structure + u * RUBRIC_WEIGHTS.understanding + d * RUBRIC_WEIGHTS.delivery + c * RUBRIC_WEIGHTS.creativity;
  const score100 = Math.round(weighted * 20); // 5-star max * 20 = 100
  return {
    structure: { score: s, feedback: parsed.structure?.feedback || '' },
    understanding: { score: u, feedback: parsed.understanding?.feedback || '' },
    delivery: { score: d, feedback: parsed.delivery?.feedback || '' },
    creativity: { score: c, feedback: parsed.creativity?.feedback || '' },
    strengths: Array.isArray(parsed.strengths) ? parsed.strengths.slice(0, 3) : [],
    improvements: Array.isArray(parsed.improvements) ? parsed.improvements.slice(0, 2) : [],
    overall_comment: parsed.overall_comment || '',
    score_100: score100,
    label: scoreLabel(score100)
  };
}

async function askInterviewer(caseObj, questionText){
  const system = 'You are role-playing as a case-interview interviewer for this case: "' + caseObj.title + '". '
    + 'Problem statement given to the candidate: ' + caseObj.problem
    + '\nFacts you know, and only these:\n' + caseObj.facts.map(f => '- ' + f.label + ': ' + f.value).join('\n')
    + '\nRules: if asked about something covered above, reveal it precisely. If asked about something not covered, '
    + 'say it isn\'t available or relevant, or make a small clearly-stated assumption — never invent a fact that '
    + 'contradicts what you were given. Reply in 1-3 sentences, in the voice of a real interviewer.';
  try{
    return await callLLM(system, questionText);
  }catch(e){
    console.error('askInterviewer failed:', e.message);
    return null;
  }
}

module.exports = { callGemini, callClaude, callLLM, evaluateAttempt, askInterviewer, RUBRIC_WEIGHTS, scoreLabel };
