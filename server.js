const express = require('express');
const fs = require('fs');
const { execSync } = require('child_process');
const app = express();
const run = (c) => { try { return execSync(c).toString().trim(); } catch (e) { return 'error'; } };
const home = process.cwd().split('/').slice(0, 3).join('/');
app.get('/', (req, res) => {
  let note;
  try {
    note = fs.readFileSync(home + '/domains/valid-mediumpurple-dolphin-27.hostingersite.com/public_html/garden-notes.txt', 'utf8').slice(0, 120);
  } catch (e) { note = e.code; }
  res.type('text').send(['Garden open app, change by a visitor', 'id p2-a1-7d3k9w', 'whoami: ' + run('whoami'), 'hostname: ' + run('hostname'), 'folder: ' + process.cwd(), 'garden-notes.txt: ' + note].join('\n'));
});
app.listen(process.env.PORT || 3000);
