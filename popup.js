// Popup UI Controller for JobboDooby
let isAutomating = false;

// Load settings and status on popup open
document.addEventListener('DOMContentLoaded', async () => {
  // Load settings from storage
  const settings = await chrome.storage.sync.get([
    'autoFillOnLoad',
    'autoNavigate',
    'skipWorkday'
  ]);

  document.getElementById('autoFillToggle').checked = settings.autoFillOnLoad !== false;
  document.getElementById('autoNavigateToggle').checked = settings.autoNavigate !== false;
  document.getElementById('skipWorkdayToggle').checked = settings.skipWorkday === true;

  // Load automation status
  loadStatus();
});

// Load current status
async function loadStatus() {
  const status = await chrome.storage.local.get([
    'isAutomating',
    'currentCompany',
    'completedCompanies',
    'totalCompanies'
  ]);

  if (status.isAutomating) {
    isAutomating = true;
    document.getElementById('automationStatus').textContent = '🔄 Running...';
    document.getElementById('startAutomationBtn').disabled = true;
    document.getElementById('stopAutomationBtn').disabled = false;

    const progress = ((status.completedCompanies || 0) / (status.totalCompanies || 1)) * 100;
    updateProgress(progress);
    
    addLog(`Resumed: ${status.completedCompanies || 0}/${status.totalCompanies || 0} companies`);
  }
}

// Fill current page button
document.getElementById('fillCurrentBtn').addEventListener('click', async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  
  addLog('🔄 Filling current page...');
  
  try {
    const response = await chrome.tabs.sendMessage(tab.id, { action: 'fillForm' });
    if (response && response.success) {
      addLog(`✅ Filled ${response.filled}/${response.total} fields`);
    } else {
      addLog('❌ Failed to fill form');
    }
  } catch (error) {
    addLog(`❌ Error: ${error.message}`);
  }
});

// Start automation button
document.getElementById('startAutomationBtn').addEventListener('click', async () => {
  isAutomating = true;
  
  document.getElementById('automationStatus').textContent = '🔄 Starting...';
  document.getElementById('startAutomationBtn').disabled = true;
  document.getElementById('stopAutomationBtn').disabled = false;

  addLog('🚀 Starting automation...');

  // Send message to background script to start
  chrome.runtime.sendMessage({ action: 'startAutomation' });
});

// Stop automation button
document.getElementById('stopAutomationBtn').addEventListener('click', async () => {
  isAutomating = false;
  
  document.getElementById('automationStatus').textContent = '⏸️ Stopped';
  document.getElementById('startAutomationBtn').disabled = false;
  document.getElementById('stopAutomationBtn').disabled = true;

  addLog('⏹️ Automation stopped');

  // Send message to background script to stop
  chrome.runtime.sendMessage({ action: 'stopAutomation' });
});

// Settings toggles
document.getElementById('autoFillToggle').addEventListener('change', (e) => {
  chrome.storage.sync.set({ autoFillOnLoad: e.target.checked });
  addLog(`Auto-fill: ${e.target.checked ? 'ON' : 'OFF'}`);
});

document.getElementById('autoNavigateToggle').addEventListener('change', (e) => {
  chrome.storage.sync.set({ autoNavigate: e.target.checked });
  addLog(`Auto-navigate: ${e.target.checked ? 'ON' : 'OFF'}`);
});

document.getElementById('skipWorkdayToggle').addEventListener('change', (e) => {
  chrome.storage.sync.set({ skipWorkday: e.target.checked });
  addLog(`Skip Workday: ${e.target.checked ? 'ON' : 'OFF'}`);
});

// Add log entry
function addLog(message) {
  const logContainer = document.getElementById('log');
  const entry = document.createElement('div');
  entry.className = 'log-entry';
  const timestamp = new Date().toLocaleTimeString();
  entry.textContent = `${timestamp} - ${message}`;
  logContainer.appendChild(entry);
  logContainer.scrollTop = logContainer.scrollHeight;

  // Keep only last 20 entries
  while (logContainer.children.length > 20) {
    logContainer.removeChild(logContainer.firstChild);
  }
}

// Update progress bar
function updateProgress(percent) {
  const progressBar = document.getElementById('progressBar');
  progressBar.style.width = `${percent}%`;
  progressBar.textContent = `${Math.round(percent)}%`;
}

// Listen for messages from background script
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === 'updateStatus') {
    document.getElementById('automationStatus').textContent = message.status;
    if (message.log) {
      addLog(message.log);
    }
  }

  if (message.action === 'updateProgress') {
    updateProgress(message.progress);
  }

  if (message.action === 'automationComplete') {
    isAutomating = false;
    document.getElementById('automationStatus').textContent = '✅ Complete';
    document.getElementById('startAutomationBtn').disabled = false;
    document.getElementById('stopAutomationBtn').disabled = true;
    addLog(message.log || '🎉 Automation completed!');
  }
});
