require('dotenv').config();
const express = require('express');
const { handleEvent, menuList } = require('./bot');
const { parseIncoming, sendAction } = require('./whatsapp');
const { getState, saveState } = require('./state');
const { scoreSubmission, askInterviewer } = require('./llm');

const app = express();
app.use(express.json());

// --- Meta webhook verification (GET) ---
app.get('/webhook', (req, res) => {
  const mode = req.query['hub.mode'];
  const token = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];
  if(mode === 'subscribe' && token === process.env.WEBHOOK_VERIFY_TOKEN){
    return res.status(200).send(challenge);
  }
  return res.sendStatus(403);
});

// --- Incoming messages (POST) ---
app.post('/webhook', async (req, res) => {
  // Acknowledge immediately — Meta expects a fast 200, actual reply happens async below.
  res.sendStatus(200);

  const event = parseIncoming(req.body);
  if(!event) return; // status callback or unsupported message type, nothing to do

  const userId = event.from;
  const state = getState(userId);

  try{
    const { actions, state: newState } = await handleEvent(
      state,
      { kind: event.kind, value: event.value },
      { scoreSubmission, askInterviewer }
    );
    saveState(userId, newState);
    for(const action of actions){
      await sendAction(userId, action);
    }
  }catch(e){
    console.error('Error handling message:', e);
    try{ await sendAction(userId, { type:'text', text:'Something went wrong on my end — try /menu.' }); }catch(_){}
  }
});

app.get('/', (req, res) => res.send('Case Prep Buddy webhook is running.'));

const port = process.env.PORT || 3000;
app.listen(port, () => console.log('Listening on port ' + port));

module.exports = app;
