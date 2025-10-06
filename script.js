const API_BASE = 'http://localhost:8080/api/posts';
const log = document.getElementById('log');

function logMessage(message) {
  log.innerHTML += `<p>${message}</p>`;
}

async function testGet() {
  try {
    const res = await fetch(API_BASE);
    const data = await res.json();
    logMessage(`GET Success: ${JSON.stringify(data)}`);
  } catch (err) {
    logMessage(`GET Error: ${err.message}`);
  }
}

async function test404() {
  try {
    const res = await fetch(API_BASE + '/999999');
    if (!res.ok) throw new Error(`Status ${res.status}`);
    logMessage('404 Test Passed');
  } catch (err) {
    logMessage(`404 Handled: ${err.message}`);
  }
}

async function testTimeout() {
  try {
    const controller = new AbortController();
    setTimeout(() => controller.abort(), 1000);
    const res = await fetch(API_BASE, { signal: controller.signal });
    const data = await res.json();
    logMessage(`Timeout Test: ${JSON.stringify(data)}`);
  } catch (err) {
    logMessage(`Timeout Handled: ${err.message}`);
  }
}

async function testUnauthorized() {
  try {
    const res = await fetch(API_BASE, {
      headers: { Authorization: 'Bearer invalid-token' }
    });
    if (res.status === 401) throw new Error('Unauthorized');
    logMessage('401 Test Passed');
  } catch (err) {
    logMessage(`401 Handled: ${err.message}`);
  }
}

async function testServerError() {
  try {
    const res = await fetch(API_BASE + '/error');
    if (res.status === 500) throw new Error('Server Error');
    logMessage('500 Test Passed');
  } catch (err) {
    logMessage(`500 Handled: ${err.message}`);
  }
}

document.getElementById('postForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const title = document.getElementById('title').value.trim();
  const body = document.getElementById('body').value.trim();

  if (!title || !body) {
    logMessage('POST Error: Missing fields');
    return;
  }

  try {
    const res = await fetch(API_BASE, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, body })
    });
    const result = await res.json();
    logMessage(`POST Success: ${JSON.stringify(result)}`);
  } catch (err) {
    logMessage(`POST Error: ${err.message}`);
  }
});
