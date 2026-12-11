const http = require('http');

const port = Number(process.env.PORT) || 8000;

function log(level, message) {
  console.log(`[${new Date().toISOString()}] [${level}] ${message}`);
}

const server = http.createServer((req, res) => {
  log('INFO', `${req.method} ${req.url}`);
  res.end('ok\n');
});

server.listen(port, () => {
  log('INFO', '*'.repeat(70));
  log('INFO', `SERVICE RUNNING on port ${port}`);
  log('INFO', '*'.repeat(70));
});
