const assert = require('assert');
const { freshState, handleEvent } = require('../src/bot');

const mockDeps = {
  scoreSubmission: async (text, caseObj) => ({
    structure: { score: 7, feedback: 'Decent MECE buckets.' },
    math_accuracy: { score: 6, feedback: 'Numbers mostly right.' },
    communication: { score: 8, feedback: 'Clear and concise.' },
    insight_quality: { score: 7, feedback: 'Good so-what.' },
    overall_score: 7,
    overall_feedback: 'Tighten the math walk-through next time.'
  }),
  askInterviewer: async (caseObj, q) => 'Assume the average account balance is roughly ₹8,000 unless told otherwise.'
};

async function run(){
  let state = freshState();
  let step;

  step = await handleEvent(state, { kind:'text', value:'hi' }, mockDeps);
  assert.strictEqual(step.actions[0].type, 'list');
  state = step.state;
  console.log('✓ greeting shows menu');

  step = await handleEvent(state, { kind:'id', value:'menu_case' }, mockDeps); state = step.state;
  step = await handleEvent(state, { kind:'id', value:'diff_easy' }, mockDeps); state = step.state;
  step = await handleEvent(state, { kind:'id', value:'sector_bfsi' }, mockDeps); state = step.state;
  assert.strictEqual(state.currentCaseId, 'bfsi-easy');
  assert.strictEqual(state.progress.casesStarted, 1);
  console.log('✓ difficulty/sector picker routes to the right case');

  step = await handleEvent(state, { kind:'id', value:'fact_0' }, mockDeps); state = step.state;
  assert.deepStrictEqual(state.revealed, [0]);
  console.log('✓ fact reveal tracks revealed indices');

  step = await handleEvent(state, { kind:'id', value:'ask_interviewer' }, mockDeps); state = step.state;
  step = await handleEvent(state, { kind:'text', value:'What is the average account balance?' }, mockDeps); state = step.state;
  assert.ok(step.actions[0].text.includes('₹8,000'));
  console.log('✓ interviewer Q&A calls the LLM and stays grounded');

  step = await handleEvent(state, { kind:'id', value:'ready_structure' }, mockDeps); state = step.state;
  step = await handleEvent(state, { kind:'text', value:'I would segment churn by cohort and tenure.' }, mockDeps); state = step.state;
  let guard = 0;
  while(state.stepIdx < 4 && guard < 10){
    step = await handleEvent(state, { kind:'id', value:'next_step' }, mockDeps); state = step.state; guard++;
  }
  assert.strictEqual(state.progress.casesCompleted, 1);
  console.log('✓ solution reveal steps through to completion and marks the case done');

  step = await handleEvent(state, { kind:'id', value:'mock_from_case' }, mockDeps); state = step.state;
  step = await handleEvent(state, { kind:'text', value:'Segment by cohort, size revenue at risk, recommend retention offer.' }, mockDeps); state = step.state;
  assert.strictEqual(state.progress.mockScores.length, 1);
  assert.strictEqual(state.progress.mockScores[0].overall, 7);
  console.log('✓ mock room scores via the LLM and records the score');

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
  console.log('✓ reset clears progress');

  console.log('\nALL TESTS PASSED');
}

run().catch(e => { console.error('TEST FAILED:', e); process.exit(1); });
