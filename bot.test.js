const assert = require('assert');
const { freshState, handleEvent, CASES } = require('./bot');

const mockDeps = {
  evaluateAttempt: async (text, caseObj) => ({
    structure: { score: 4, feedback: 'Solid MECE buckets.' },
    understanding: { score: 5, feedback: 'Grasped the core tension well.' },
    delivery: { score: 4, feedback: 'Clear and paced well.' },
    creativity: { score: 3, feedback: 'A bit conventional.' },
    strengths: ['Clean structure', 'Good use of the given facts'],
    improvements: ['Push further on the so-what'],
    overall_comment: 'Strong attempt overall.',
    score_100: Math.round((4*0.35 + 5*0.25 + 4*0.25 + 3*0.15) * 20),
    label: 'good'
  }),
  askInterviewer: async (caseObj, q) => 'Assume the average order value is roughly ₹400 unless told otherwise.'
};

async function run(){
  let state = freshState();
  let step;

  step = await handleEvent(state, { kind:'text', value:'hi' }, mockDeps);
  assert.strictEqual(step.actions[0].type, 'list');
  state = step.state;
  console.log('✓ greeting shows menu');

  assert.ok(CASES.length >= 20, 'expected an expanded case library');
  const sample = CASES[0];
  ['type','difficulty','sector','company','college','problem','facts','solutionSteps'].forEach(k=>{
    assert.ok(sample[k] !== undefined, 'case missing field: ' + k);
  });
  console.log('✓ case schema has type/company/college');

  step = await handleEvent(state, { kind:'id', value:'startcase_' + sample.id }, mockDeps); state = step.state;
  assert.strictEqual(state.currentCaseId, sample.id);
  assert.strictEqual(state.progress.casesStarted, 1);
  console.log('✓ direct case launch works');

  step = await handleEvent(state, { kind:'id', value:'fact_0' }, mockDeps); state = step.state;
  assert.deepStrictEqual(state.revealed, [0]);
  console.log('✓ fact reveal tracks revealed indices');

  step = await handleEvent(state, { kind:'id', value:'ask_interviewer' }, mockDeps); state = step.state;
  step = await handleEvent(state, { kind:'text', value:'What is the average order value?' }, mockDeps); state = step.state;
  assert.ok(step.actions[0].text.includes('₹400'));
  console.log('✓ interviewer Q&A calls the LLM and stays grounded');

  step = await handleEvent(state, { kind:'id', value:'ready_structure' }, mockDeps); state = step.state;
  step = await handleEvent(state, { kind:'text', value:'I would segment by cohort and quantify the impact.' }, mockDeps); state = step.state;
  let guard = 0;
  while(state.stepIdx < sample.solutionSteps.length - 1 && guard < 12){
    step = await handleEvent(state, { kind:'id', value:'next_step' }, mockDeps); state = step.state; guard++;
  }
  assert.strictEqual(state.progress.casesCompleted, 1);
  console.log('✓ solution reveal steps through to completion and marks the case done');

  step = await handleEvent(state, { kind:'id', value:'mock_from_case' }, mockDeps); state = step.state;
  step = await handleEvent(state, { kind:'text', value:'Segment by cohort, quantify, recommend a fix.' }, mockDeps); state = step.state;
  const scorecardAction = step.actions.find(a => a.type === 'scorecard');
  assert.ok(scorecardAction, 'expected a scorecard action');
  assert.strictEqual(scorecardAction.data.score_100, Math.round((4*0.35 + 5*0.25 + 4*0.25 + 3*0.15) * 20));
  assert.strictEqual(state.progress.history.length, 1);
  assert.strictEqual(state.progress.history[0].caseId, sample.id);
  assert.strictEqual(state.progress.history[0].company, sample.company);
  assert.strictEqual(state.progress.history[0].college, sample.college);
  console.log('✓ mock room scores via the weighted rubric and records rich history');

  step = await handleEvent(state, { kind:'text', value:'/frameworks' }, mockDeps); state = step.state;
  step = await handleEvent(state, { kind:'id', value:'fw_vrio' }, mockDeps); state = step.state;
  assert.ok(step.actions[0].text.includes('VRIO'));
  console.log('✓ framework lookup via slash command + list works');

  step = await handleEvent(state, { kind:'text', value:'blah unrelated text' }, mockDeps); state = step.state;
  assert.strictEqual(state.progress.fallbackCount, 1);
  console.log('✓ unrecognized free text increments the fallback counter');

  step = await handleEvent(state, { kind:'id', value:'menu_progress' }, mockDeps); state = step.state;
  assert.ok(step.actions[0].text.includes('Streak'));
  console.log('✓ progress card renders');

  step = await handleEvent(state, { kind:'id', value:'progress_reset' }, mockDeps); state = step.state;
  assert.strictEqual(state.progress.casesCompleted, 0);
  assert.strictEqual(state.progress.history.length, 0);
  console.log('✓ reset clears progress and history');

  console.log('\nALL TESTS PASSED');
}

run().catch(e => { console.error('TEST FAILED:', e); process.exit(1); });
