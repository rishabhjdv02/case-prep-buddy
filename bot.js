const { CASES, GUESSTIMATES, SNIPPETS, FRAMEWORKS } = require('./content');

// ---- state helpers ----
function freshState(){
  return {
    awaiting: null,            // null | 'structure' | 'mock' | 'interviewer'
    currentCaseId: null,
    revealed: [],              // fact indices already revealed
    stepIdx: -1,
    mockCaseId: null,
    progress: { streak:0, lastActiveDate:null, casesStarted:0, casesCompleted:0, fallbackCount:0, history:[] }
  };
}
function todayStr(d = new Date()){ return d.toISOString().slice(0,10); }
function yesterdayStr(d = new Date()){ const x = new Date(d); x.setDate(x.getDate()-1); return todayStr(x); }
function dayOfYear(d = new Date()){ const start = new Date(d.getFullYear(),0,0); return Math.floor((d-start)/86400000); }
function bumpStreak(state){
  const t = todayStr();
  if(state.progress.lastActiveDate === t){ /* already counted */ }
  else if(state.progress.lastActiveDate === yesterdayStr()){ state.progress.streak += 1; state.progress.lastActiveDate = t; }
  else { state.progress.streak = 1; state.progress.lastActiveDate = t; }
}
function findCase(id){ return CASES.find(c => c.id === id); }

// ---- action builders (transport-agnostic; whatsapp.js turns these into API calls) ----
const text = (t) => ({ type:'text', text:t });
const buttons = (t, btns) => ({ type:'buttons', text:t, buttons:btns }); // btns: [{id,title}] max 3
const list = (t, buttonLabel, rows) => ({ type:'list', text:t, buttonLabel, rows }); // rows: [{id,title,description}] max 10

function menuList(){
  return list('Hey, I\'m Case Prep Buddy. What would you like to do?', 'Menu', [
    { id:'menu_daily', title:'📌 Daily Sprint', description:'A 2-minute guesstimate or sector snippet' },
    { id:'menu_case', title:'🎯 Browse Cases', description:'Pick a case to work through' },
    { id:'menu_mock', title:'🎤 Mock Room', description:'Get scored against the weighted rubric' },
    { id:'menu_frameworks', title:'📚 Frameworks', description:'4P / 7P / 5C / VRIO / PESTEL quick reference' },
    { id:'menu_progress', title:'📊 My Progress', description:'Streak, completion rate, case history' }
  ]);
}

function dailySprintActions(){
  const total = GUESSTIMATES.length + SNIPPETS.length;
  const idx = dayOfYear() % total;
  if(idx < GUESSTIMATES.length){
    return [ text('📌 Today\'s micro-drill (guesstimate):\n\n' + GUESSTIMATES[idx]) ];
  }
  const s = SNIPPETS[idx - GUESSTIMATES.length];
  return [ text('📌 Today\'s sector snippet — ' + s.title + '\n\n' + s.body) ];
}

function caseListRows(){
  return CASES.slice(0, 10).map(c => ({
    id: 'startcase_' + c.id, title: c.title.slice(0, 24),
    description: c.type + ' · ' + c.difficulty + ' · ' + c.company
  }));
}

function caseOptionsList(state){
  const c = findCase(state.currentCaseId);
  const rows = c.facts
    .map((f,i)=>({ id:'fact_'+i, title:'❓ ' + f.label.slice(0,20), description: f.label }))
    .filter((_,i)=>!state.revealed.includes(i));
  rows.push({ id:'ask_interviewer', title:'💬 Ask something else', description:'Type a free-text clarifying question' });
  rows.push({ id:'ready_structure', title:'✅ Ready to structure', description:'Commit to your structure and see the walkthrough' });
  return list(c.title + '\n\n' + c.problem, 'Options', rows);
}

function frameworksList(){
  return list('Quick-reference a framework, or type a shortcut like /vrio anytime.', 'Frameworks', [
    { id:'fw_4p', title:'4P' }, { id:'fw_7p', title:'7P' }, { id:'fw_5c', title:'5C' },
    { id:'fw_vrio', title:'VRIO' }, { id:'fw_pestel', title:'PESTEL' }
  ]);
}
function frameworkCard(key){
  const f = FRAMEWORKS[key];
  return text(f.name + '\n\n' + f.points.map(p=>'• '+p).join('\n'));
}

function progressCard(state){
  const p = state.progress;
  const completion = p.casesStarted ? Math.round(100*p.casesCompleted/p.casesStarted) : 0;
  const latest = p.history.length ? p.history[p.history.length-1].score_100 : '—';
  return text(
    '📊 Your prep metrics:\n' +
    '🔥 Streak: ' + p.streak + ' days\n' +
    '✅ Case completion: ' + completion + '%\n' +
    '💬 Fallback taps: ' + p.fallbackCount + '\n' +
    '🎤 Latest Case Score: ' + latest + (latest !== '—' ? '/100' : '')
  );
}

// ---- the main event handler ----
// event: { kind:'text'|'id', value:string }
// deps: { evaluateAttempt: async (text, caseObj|null) => rubricObj|null,
//         askInterviewer: async (caseObj, questionText) => string|null }
async function handleEvent(state, event, deps){
  const actions = [];
  bumpStreak(state);

  // --- button/list selections (deterministic tree) ---
  if(event.kind === 'id'){
    const id = event.value;
    if(id === 'menu_daily'){ actions.push(...dailySprintActions()); actions.push(buttons('What next?', [{id:'menu_case',title:'Browse Cases'},{id:'menu_root',title:'Menu'}])); return { actions, state }; }
    if(id === 'menu_root'){ actions.push(menuList()); return { actions, state }; }
    if(id === 'menu_case'){ actions.push(list('Pick a case:', 'Cases', caseListRows())); return { actions, state }; }
    if(id === 'menu_mock'){ state.awaiting = 'mock'; state.mockCaseId = null; actions.push(text('🎤 Mock Room — paste or type the structure or synthesis you\'d say out loud, and I\'ll score it against the weighted rubric (Structure 35% · Understanding 25% · Delivery 25% · Creativity 15%).')); return { actions, state }; }
    if(id === 'menu_frameworks'){ actions.push(frameworksList()); return { actions, state }; }
    if(id === 'menu_progress'){ actions.push(progressCard(state)); actions.push(buttons('', [{id:'progress_reset',title:'🔄 Reset progress'},{id:'menu_root',title:'Menu'}])); return { actions, state }; }
    if(id === 'progress_reset'){ Object.assign(state, freshState()); actions.push(text('Progress reset. Starting fresh.')); actions.push(menuList()); return { actions, state }; }

    if(id.startsWith('startcase_')){
      const caseId = id.slice('startcase_'.length);
      const found = findCase(caseId);
      if(!found){ actions.push(text('Couldn\'t find that case.')); actions.push(menuList()); return { actions, state }; }
      state.currentCaseId = found.id; state.revealed = []; state.stepIdx = -1; state.progress.casesStarted += 1;
      actions.push(caseOptionsList(state));
      return { actions, state };
    }
    if(id === 'resume_case'){
      if(!state.currentCaseId){ actions.push(text('No case in progress — start one from the library.')); actions.push(menuList()); return { actions, state }; }
      actions.push(caseOptionsList(state));
      return { actions, state };
    }
    if(id.startsWith('fact_')){
      const i = parseInt(id.split('_')[1], 10);
      const c = findCase(state.currentCaseId);
      state.revealed.push(i);
      actions.push(text(c.facts[i].label + ': ' + c.facts[i].value));
      actions.push(caseOptionsList(state));
      return { actions, state };
    }
    if(id === 'ask_interviewer'){
      state.awaiting = 'interviewer';
      actions.push(text('Type your question and I\'ll answer in character as the interviewer.'));
      actions.push(buttons('', [{id:'ready_structure',title:'✅ Ready to structure'}]));
      return { actions, state };
    }
    if(id === 'ready_structure'){
      state.awaiting = 'structure';
      actions.push(text('Go ahead — type out how you\'d structure this problem.'));
      actions.push(buttons('', [{id:'skip_solution',title:'⏭ Skip to solution'}]));
      return { actions, state };
    }
    if(id === 'skip_solution'){ state.awaiting = null; return beginSolution(state, actions); }
    if(id === 'next_step'){ return revealStep(state, actions); }
    if(id === 'mock_from_case'){
      state.awaiting = 'mock'; state.mockCaseId = state.currentCaseId;
      const c = findCase(state.currentCaseId);
      actions.push(text('🎤 End Case & Evaluate — type (or read out) the structure/synthesis you\'d say for "' + c.title + '".'));
      return { actions, state };
    }
    if(id.startsWith('fw_')){
      actions.push(frameworkCard(id.slice(3)));
      actions.push(buttons('', [{id:'menu_frameworks',title:'📚 Another'},{id:'menu_root',title:'Menu'}]));
      return { actions, state };
    }
    actions.push(text('Not sure what that button was — here\'s the menu.'));
    actions.push(menuList());
    return { actions, state };
  }

  // --- free text routing ---
  const raw = event.value.trim();
  const lower = raw.toLowerCase();
  const SLASH = { '/menu':'menu_root','/frameworks':'menu_frameworks','/progress':'menu_progress',
    '/daily':'menu_daily','/case':'menu_case','/mock':'menu_mock',
    '/4p':'fw_4p','/7p':'fw_7p','/5c':'fw_5c','/vrio':'fw_vrio','/pestel':'fw_pestel' };
  if(lower === '/reset'){ Object.assign(state, freshState()); actions.push(text('Progress reset.')); actions.push(menuList()); return { actions, state }; }
  if(SLASH[lower]) return handleEvent(state, { kind:'id', value: SLASH[lower] }, deps);
  if(['hi','hello','hey','menu','start'].includes(lower)){ actions.push(menuList()); return { actions, state }; }

  if(state.awaiting === 'structure'){
    state.awaiting = null;
    actions.push(text('Locking that in. Here\'s how a strong answer unpacks this, one step at a time:'));
    return beginSolution(state, actions);
  }
  if(state.awaiting === 'mock'){
    state.awaiting = null;
    const caseObj = state.mockCaseId ? findCase(state.mockCaseId) : null;
    const result = await deps.evaluateAttempt(raw, caseObj);
    if(!result){ actions.push(text('I couldn\'t score that just now — mind trying again in a moment?')); actions.push(menuList()); return { actions, state }; }
    actions.push({ type:'scorecard', data: result });
    state.progress.history.push({
      date: todayStr(), caseId: caseObj ? caseObj.id : null, title: caseObj ? caseObj.title : 'Standalone attempt',
      type: caseObj ? caseObj.type : null, difficulty: caseObj ? caseObj.difficulty : null,
      company: caseObj ? caseObj.company : null, college: caseObj ? caseObj.college : null,
      score_100: result.score_100, label: result.label,
      structure: result.structure.score, understanding: result.understanding.score,
      delivery: result.delivery.score, creativity: result.creativity.score
    });
    actions.push(buttons('', [{id:'menu_case',title:'🎯 Another case'},{id:'menu_root',title:'Menu'}]));
    return { actions, state };
  }
  if(state.awaiting === 'interviewer'){
    const c = findCase(state.currentCaseId);
    const answer = await deps.askInterviewer(c, raw);
    actions.push(text(answer || 'Let\'s set that aside for now — what would you assume, and why?'));
    actions.push(caseOptionsList(state));
    return { actions, state };
  }

  state.progress.fallbackCount += 1;
  actions.push(text('I didn\'t catch that as one of the options above — type /menu to see everything I can do.'));
  return { actions, state };
}

function beginSolution(state, actions){
  state.stepIdx = -1;
  return revealStep(state, actions);
}
function revealStep(state, actions){
  state.stepIdx += 1;
  const c = findCase(state.currentCaseId);
  if(state.stepIdx < c.solutionSteps.length){
    actions.push(text('Step ' + (state.stepIdx+1) + ' of ' + c.solutionSteps.length + ':\n' + c.solutionSteps[state.stepIdx]));
    if(state.stepIdx + 1 < c.solutionSteps.length){
      actions.push(buttons('', [{id:'next_step',title:'Next step ➡'}]));
    } else {
      state.progress.casesCompleted += 1;
      actions.push(text('That\'s the full walkthrough. Ready for End Case & Evaluate?'));
      actions.push(buttons('', [{id:'mock_from_case',title:'🎤 Score my attempt'},{id:'menu_root',title:'Menu'}]));
    }
  }
  return { actions, state };
}

function renderScorecardText(r){
  const rows = [['structure','Structure'],['understanding','Understanding'],['delivery','Delivery'],['creativity','Creativity']];
  let out = '🎤 Evaluation result:\n';
  rows.forEach(([k,label])=>{
    const item = r[k] || {score:0, feedback:''};
    out += '\n' + label + ': ' + '★'.repeat(item.score) + '☆'.repeat(5-item.score) + ' — ' + (item.feedback||'');
  });
  out += '\n\nCase Score: ' + r.score_100 + '/100 (' + r.label + ')';
  if(r.strengths && r.strengths.length) out += '\n\nStrengths:\n' + r.strengths.map(s=>'• '+s).join('\n');
  if(r.improvements && r.improvements.length) out += '\n\nWork on:\n' + r.improvements.map(s=>'• '+s).join('\n');
  if(r.overall_comment) out += '\n\n' + r.overall_comment;
  return out;
}

module.exports = { freshState, handleEvent, menuList, findCase, renderScorecardText, CASES, FRAMEWORKS };
