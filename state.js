const fs = require('fs');
const path = require('path');
const { freshState } = require('./bot');

const DATA_FILE = path.join(__dirname, '..', 'data', 'users.json');
let users = {};

function load(){
  try{
    if(fs.existsSync(DATA_FILE)) users = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
  }catch(e){ console.warn('Could not load saved state, starting fresh:', e.message); users = {}; }
}
function persist(){
  try{
    fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });
    fs.writeFileSync(DATA_FILE, JSON.stringify(users));
  }catch(e){ console.warn('Could not persist state (non-fatal):', e.message); }
}
function getState(userId){
  if(!users[userId]) users[userId] = freshState();
  return users[userId];
}
function saveState(userId, state){
  users[userId] = state;
  persist();
}

load();

module.exports = { getState, saveState };
