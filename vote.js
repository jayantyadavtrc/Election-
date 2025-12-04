// vote.js - voter page logic
const CANDIDATES = ["Candidate A","Candidate B","Candidate C"]; // Edit names as needed
const usedTokensKey = 'election_usedTokens';
const votesKey = 'election_votes';

function $(id){return document.getElementById(id);}

function renderCandidates(){
  const container = document.getElementById('candidates');
  container.innerHTML = '';
  CANDIDATES.forEach((c, i) => {
    const id = 'cand_' + i;
    const label = document.createElement('label');
    label.innerHTML = `<input type="radio" name="candidate" value="${c}" required /> ${c}<br/>`;
    container.appendChild(label);
  });
}

function getStorage(key, defaultValue){ try{ return JSON.parse(localStorage.getItem(key)) || defaultValue; }catch(e){ return defaultValue; } }

renderCandidates();

const urlParams = new URLSearchParams(window.location.search);
const token = urlParams.get('token');

const usedTokens = getStorage(usedTokensKey, {});
const votes = getStorage(votesKey, []);

if (!token){
  $('status').innerText = 'Invalid or missing voting link.';
  $('voteForm').classList.add('disabled');
} else if (usedTokens[token]){
  $('status').innerText = 'This link has already been used. Vote cannot be cast again.';
  $('voteForm').classList.add('disabled');
} else {
  // allow voting
}

document.getElementById('voteForm').addEventListener('submit', function(e){
  e.preventDefault();
  const sel = document.querySelector('input[name="candidate"]:checked');
  if (!sel) return;
  const candidate = sel.value;
  usedTokens[token] = true;
  votes.push({ token: token, candidate: candidate, ts: new Date().toISOString() });
  localStorage.setItem(usedTokensKey, JSON.stringify(usedTokens));
  localStorage.setItem(votesKey, JSON.stringify(votes));
  $('status').innerText = 'Your vote has been submitted successfully!';
  $('voteForm').classList.add('disabled');
});
