require('dotenv').config();
const express = require('express');
const path = require('path');
const { handleEvent } = require('./bot');
const { getState, saveState } = require('./state');
const { evaluateAttempt, askInterviewer } = require('./llm');
const { CASES, FRAMEWORKS } = require('./content');

const app = express();
app.use(express.json());

app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'index.html')));

// Static catalog data — lets the frontend render a browsable library/framework
// grid without needing to walk the chat flow to discover what exists.
app.get('/api/catalog', (req, res) => {
  res.json({
    cases: CASES.map(c => ({
      id: c.id, title: c.title, sector: c.sector, difficulty: c.difficulty,
      type: c.type, company: c.company, college: c.college,
      problem: c.problem,
      teaser: c.problem.length > 130 ? c.problem.slice(0, 130) + '…' : c.problem,
      factCount: c.facts.length, stepCount: c.solutionSteps.length
    })),
    frameworks: Object.entries(FRAMEWORKS).map(([key, f]) => ({ key, name: f.name, pointCount: f.points.length, points: f.points }))
  });
});

// Current state snapshot for a session — used to hydrate the dashboard/outline
// on page load without needing to send a chat event first.
app.get('/api/progress', (req, res) => {
  const sessionId = req.query.sessionId;
  if(!sessionId) return res.status(400).json({ error: 'sessionId is required' });
  const state = getState(sessionId);
  res.json({ progress: state.progress, currentCaseId: state.currentCaseId, revealed: state.revealed, stepIdx: state.stepIdx });
});

app.post('/api/event', async (req, res) => {
  const { sessionId, kind, value } = req.body || {};
  if(!sessionId || !kind || value === undefined){
    return res.status(400).json({ error: 'sessionId, kind, and value are required' });
  }
  const state = getState(sessionId);
  try{
    const { actions, state: newState } = await handleEvent(
      state,
      { kind, value },
      { evaluateAttempt, askInterviewer }
    );
    saveState(sessionId, newState);
    res.json({
      actions,
      meta: { currentCaseId: newState.currentCaseId, revealed: newState.revealed, stepIdx: newState.stepIdx, progress: newState.progress }
    });
  }catch(e){
    console.error('Error handling event:', e);
    res.status(500).json({ actions: [{ type: 'text', text: 'Something went wrong on my end — try again.' }] });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log('Web version listening on port ' + port));

module.exports = app;
