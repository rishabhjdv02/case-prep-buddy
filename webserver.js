require('dotenv').config();
const express = require('express');
const path = require('path');
const { handleEvent } = require('./bot');
const { getState, saveState } = require('./state');
const { scoreSubmission, askInterviewer } = require('./llm');

const app = express();
app.use(express.json());

app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'index.html')));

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
      { scoreSubmission, askInterviewer }
    );
    saveState(sessionId, newState);
    res.json({ actions });
  }catch(e){
    console.error('Error handling event:', e);
    res.status(500).json({ actions: [{ type: 'text', text: 'Something went wrong on my end — try again.' }] });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log('Web version listening on port ' + port));

module.exports = app;
