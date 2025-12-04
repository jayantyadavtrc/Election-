// admin.js - admin panel logic
const ADMIN_PASSWORD = 'admin123'; // change as needed
const usedTokensKey = 'election_usedTokens';
const votesKey = 'election_votes';

function getStorage(key, defaultValue){ try{ return JSON.parse(localStorage.getItem(key)) || defaultValue; }catch(e){ return defaultValue; } }

document.getElementById('loginBtn').addEventListener('click', function(){
  const pass = document.getElementById('adminPass').value;
  if (pass === ADMIN_PASSWORD){
    showAdmin();
  } else {
    document.getElementById('loginStatus').innerText = 'Incorrect password';
  }
});

function showAdmin(){
  document.getElementById('adminLogin').style.display = 'none';
  document.getElementById('adminView').style.display = 'block';
  loadResults();
}

function loadResults(){
  const votes = getStorage(votesKey, []);
  const counts = {};
  votes.forEach(v => { counts[v.candidate] = (counts[v.candidate] || 0) + 1; });
  const tbody = document.getElementById('resultsTable');
  tbody.innerHTML = '';
  Object.keys(counts).forEach(c => {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${c}</td><td>${counts[c]}</td>`;
    tbody.appendChild(tr);
  });
  document.getElementById('totalVotes').innerText = votes.length;
  drawChart(counts);
}

function drawChart(counts){
  const ctx = document.getElementById('chart').getContext('2d');
  const labels = Object.keys(counts);
  const data = Object.values(counts);
  if (window._electionChart) window._electionChart.destroy();
  window._electionChart = new Chart(ctx, {
    type: 'pie',
    data: { labels: labels, datasets: [{ data: data }] }
  });
}

document.getElementById('exportCSV').addEventListener('click', function(){
  const votes = getStorage(votesKey, []);
  let csv = 'Token,Candidate,Timestamp\n';
  votes.forEach(v => { csv += `${v.token},${v.candidate},${v.ts}\n`; });
  downloadFile(csv, 'votes.csv', 'text/csv');
});

document.getElementById('exportTXT').addEventListener('click', function(){
  const votes = getStorage(votesKey, []);
  let txt = 'Election Vote Results\n\n';
  votes.forEach(v => { txt += `Token: ${v.token} -> ${v.candidate} at ${v.ts}\n`; });
  downloadFile(txt, 'votes.txt', 'text/plain');
});

document.getElementById('generateLinks').addEventListener('click', function(){
  const list = [];
  for (let i=0;i<20;i++){
    const t = Math.random().toString(36).substring(2,10);
    list.push(t);
  }
  // Download links file (user must replace USERNAME and repo name if needed)
  let content = 'Voting links (replace USERNAME and REPO in URL):\n\n';
  list.forEach(t => { content += `https://USERNAME.github.io/REPO/vote.html?token=${t}\n`; });
  downloadFile(content, 'links.txt', 'text/plain');
});

function downloadFile(content, filename, type){
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = filename;
  a.click();
}
