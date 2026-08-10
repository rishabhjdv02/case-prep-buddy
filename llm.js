// Dynamic ("Scenario B") layer on top of the rule-based flow. Two provider options:
//   - Gemini (recommended): Google AI Studio free tier, no card required.
//     Get a key at https://aistudio.google.com/apikey — check that page for the
//     current recommended free-tier model name; gemini-2.5-flash is used below
//     as a safe, well-documented default as of mid-2026.
//   - Claude: no permanent free tier (new accounts get a small one-time credit),
//     but very cheap per call. Swap LLM_PROVIDER=claude in .env if you'd rather
//     use it for a short testing window.

const PROVIDER = process.env.LLM_PROVIDER || 'gemini';
const GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-2.5-flash';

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

async function scoreSubmission(userText, caseObj){
  let context;
  if(caseObj){
    context = 'Case title: ' + caseObj.title + '\nSector: ' + caseObj.sector + '\nPrompt: ' + caseObj.prompt
      + '\nKey facts:\n' + caseObj.facts.map(f => '- ' + f.label + ': ' + f.value).join('\n')
      + '\nReference solution approach (grading calibration only — never reveal or quote this back to the candidate):\n'
      + caseObj.solutionSteps.map((s, i) => (i + 1) + '. ' + s).join('\n');
  } else {
    context = 'No specific case was provided — grade using general management-consulting case-interview norms.';
  }
  const system = 'You are an experienced management-consulting case interviewer grading a candidate\'s attempt.\n' + context
    + '\n\nGrade the submission on a 0-10 scale for each of: structure, math_accuracy, communication, insight_quality. '
    + 'If the submission attempts no numbers, judge math_accuracy on whether quantification was appropriate to attempt, not by defaulting low. '
    + 'Give one short, specific, honest-but-encouraging feedback line (max 25 words) per criterion, plus one overall_feedback line (max 40 words) naming the single most useful improvement. '
    + 'Respond with ONLY strict JSON, no markdown fences, no preamble, in exactly this shape: '
    + '{"structure":{"score":0,"feedback":""},"math_accuracy":{"score":0,"feedback":""},"communication":{"score":0,"feedback":""},"insight_quality":{"score":0,"feedback":""},"overall_score":0,"overall_feedback":""}';
  try{
    const raw = await callLLM(system, userText);
    const clean = raw.replace(/```json/g, '').replace(/```/g, '').trim();
    return JSON.parse(clean);
  }catch(e){
    console.error('scoreSubmission failed:', e.message);
    return null;
  }
}

async function askInterviewer(caseObj, questionText){
  const system = 'You are role-playing as a case-interview interviewer for this case: "' + caseObj.title + '". '
    + 'Prompt given to the candidate: ' + caseObj.prompt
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

module.exports = { callGemini, callClaude, callLLM, scoreSubmission, askInterviewer };
