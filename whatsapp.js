const GRAPH_VERSION = process.env.GRAPH_VERSION || 'v21.0';
const { renderScorecardText } = require('./bot');

function apiUrl(){
  const phoneId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  return `https://graph.facebook.com/${GRAPH_VERSION}/${phoneId}/messages`;
}

async function callGraphAPI(body){
  const token = process.env.WHATSAPP_ACCESS_TOKEN;
  const res = await fetch(apiUrl(), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
    body: JSON.stringify(body)
  });
  if(!res.ok){
    const errText = await res.text();
    console.error('WhatsApp send failed:', res.status, errText);
  }
  return res;
}

// Parse an incoming webhook POST body into a simple event, or null if there's
// nothing actionable (e.g. a delivery-status callback rather than a message).
function parseIncoming(body){
  try{
    const value = body.entry?.[0]?.changes?.[0]?.value;
    const msg = value?.messages?.[0];
    if(!msg) return null;
    const from = msg.from;
    if(msg.type === 'text'){
      return { from, kind: 'text', value: msg.text.body };
    }
    if(msg.type === 'interactive'){
      const inter = msg.interactive;
      if(inter.type === 'button_reply') return { from, kind: 'id', value: inter.button_reply.id };
      if(inter.type === 'list_reply') return { from, kind: 'id', value: inter.list_reply.id };
    }
    if(msg.type === 'button'){ // template quick-reply button (legacy shape)
      return { from, kind: 'id', value: msg.button.payload };
    }
    return { from, kind: 'text', value: '' };
  }catch(e){
    console.error('Failed to parse webhook payload:', e);
    return null;
  }
}

async function sendText(to, body){
  return callGraphAPI({ messaging_product: 'whatsapp', to, type: 'text', text: { body } });
}

// buttons: [{id, title}] — WhatsApp allows at most 3, title max 20 chars
async function sendButtons(to, body, buttons){
  const trimmed = buttons.slice(0, 3).map(b => ({ type: 'reply', reply: { id: b.id, title: b.title.slice(0, 20) } }));
  return callGraphAPI({
    messaging_product: 'whatsapp', to, type: 'interactive',
    interactive: { type: 'button', body: { text: body || ' ' }, action: { buttons: trimmed } }
  });
}

// rows: [{id, title, description}] — WhatsApp allows at most 10, title max 24 chars, description max 72
async function sendList(to, body, buttonLabel, rows){
  const trimmed = rows.slice(0, 10).map(r => ({
    id: r.id, title: r.title.slice(0, 24), description: (r.description || '').slice(0, 72)
  }));
  return callGraphAPI({
    messaging_product: 'whatsapp', to, type: 'interactive',
    interactive: {
      type: 'list', body: { text: body || ' ' },
      action: { button: (buttonLabel || 'Choose').slice(0, 20), sections: [{ title: 'Options', rows: trimmed }] }
    }
  });
}

// Turn a bot.js action into an actual WhatsApp API call.
async function sendAction(to, action){
  if(action.type === 'text') return sendText(to, action.text);
  if(action.type === 'buttons') return sendButtons(to, action.text, action.buttons);
  if(action.type === 'list') return sendList(to, action.text, action.buttonLabel, action.rows);
  if(action.type === 'scorecard') return sendText(to, renderScorecardText(action.data));
}

module.exports = { parseIncoming, sendText, sendButtons, sendList, sendAction };
