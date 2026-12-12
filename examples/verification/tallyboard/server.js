
const http = require('http'); const fs = require('fs'); const path = require('path');
const port = Number((process.argv.find(a => /^\d+$/.test(a))) || process.env.PORT || 3100);
const shell = (title, body) => `<!doctype html><html><head><meta charset="utf-8"><title>${title} · Tallyboard</title>
<link rel="stylesheet" href="/styles/globals.css"></head><body><header><span class="logo">Tallyboard</span>
<nav><a class="btn" href="/reports">Open report</a></nav></header><main>${body}</main></body></html>`;
const pages = {
  '/': shell('Home', `<div class="label">Receipts in. A finished report out.</div><h1>Where did this month go?</h1>
    <p>Drop a folder of receipts. Tallyboard groups every total by category.</p><button class="btn">Start a report</button>
    <div class="grid"><div class="card"><div class="label">Step 1</div><h3>Drop receipts</h3></div>
    <div class="card"><div class="label">Step 2</div><h3>Grouped by category</h3></div>
    <div class="card"><div class="label">Step 3</div><h3>Export CSV</h3></div></div>`),
  '/reports': shell('October report', `<div class="label">October · demo data</div><h1>$2,418.60 this month</h1>
    <div class="grid">${[['Travel', 92], ['Food', 64], ['Software', 41], ['Office', 23], ['Hosting', 18], ['Other', 9]]
      .map(([c, w]) => `<div class="card"><div class="label">${c}</div><div class="bar" style="width:${w}%"></div></div>`).join('')}</div>
    <p><button class="btn">Export CSV</button></p>`),
  '/settings': shell('Settings', `<h1>Settings</h1><div class="card">Signed in as test.user@example.com</div>`),
  '/login': shell('Sign in', `<h1>Sign in</h1><div class="card">Email <input> Password <input type="password"></div>`),
};
http.createServer((req, res) => {
  const url = req.url.split('?')[0];
  if (url === '/admin') { res.writeHead(302, { Location: '/login' }); return res.end(); }
  if (url.startsWith('/styles/') || url.startsWith('/fonts/')) {
    const f = path.join(__dirname, url.startsWith('/fonts/') ? 'public' : '', url);
    if (fs.existsSync(f)) { res.writeHead(200, { 'Content-Type': url.endsWith('.css') ? 'text/css' : 'font/ttf' }); return res.end(fs.readFileSync(f)); }
  }
  if (pages[url]) { res.writeHead(200, { 'Content-Type': 'text/html' }); return res.end(pages[url]); }
  res.writeHead(404, { 'Content-Type': 'text/html' }); res.end('<h1>404</h1>');
}).listen(port, () => console.log(`ready on http://localhost:${port}`));
