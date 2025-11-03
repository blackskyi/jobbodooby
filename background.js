// Background Service Worker for JobboDooby
// Handles automation flow - visiting companies and coordinating autofill

let isAutomating = false;
let currentCompanyIndex = 0;
let companies = [];
let settings = {};

// Load companies list on installation
chrome.runtime.onInstalled.addListener(async () => {
  console.log('JobboDooby installed!');
  await loadCompanies();
  await loadSettings();
});

// Load companies from semi-corrected.json
async function loadCompanies() {
  try {
    const response = await fetch(chrome.runtime.getURL('semi-corrected.json'));
    const data = await response.json();
    
    companies = Object.entries(data).map(([name, info]) => ({
      name,
      url: info.careers_url,
      workday: info.workday || false,
      notes: info.notes || ''
    }));
    
    console.log(`Loaded ${companies.length} companies`);
    
    // Save to storage
    await chrome.storage.local.set({ companies });
  } catch (error) {
    console.error('Failed to load companies:', error);
  }
}

// Load settings
async function loadSettings() {
  const stored = await chrome.storage.sync.get({
    autoFillOnLoad: true,
    autoNavigate: true,
    skipWorkday: false
  });
  settings = stored;
}

// Listen for messages from popup
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === 'startAutomation') {
    startAutomation();
  }
  
  if (message.action === 'stopAutomation') {
    stopAutomation();
  }
  
  if (message.action === 'getStatus') {
    sendResponse({
      isAutomating,
      currentCompanyIndex,
      totalCompanies: companies.length
    });
  }
});

// Start the automation process
async function startAutomation() {
  console.log('Starting automation...');
  
  isAutomating = true;
  await loadSettings();
  
  // Reset or continue from where we left off
  const status = await chrome.storage.local.get(['currentCompany']);
  currentCompanyIndex = status.currentCompany || 0;
  
  // Save state
  await chrome.storage.local.set({
    isAutomating: true,
    currentCompany: currentCompanyIndex,
    totalCompanies: companies.length,
    completedCompanies: 0
  });
  
  // Start processing companies
  processNextCompany();
}

// Stop automation
async function stopAutomation() {
  console.log('Stopping automation...');
  isAutomating = false;
  
  await chrome.storage.local.set({ isAutomating: false });
  
  // Notify popup
  chrome.runtime.sendMessage({
    action: 'updateStatus',
    status: '⏸️ Stopped',
    log: 'Automation stopped by user'
  });
}

// Process next company in the list
async function processNextCompany() {
  if (!isAutomating || currentCompanyIndex >= companies.length) {
    // Automation complete
    await completeAutomation();
    return;
  }
  
  const company = companies[currentCompanyIndex];
  
  // Skip Workday sites if setting is enabled
  if (settings.skipWorkday && company.workday) {
    console.log(`Skipping ${company.name} (Workday site)`);
    
    chrome.runtime.sendMessage({
      action: 'updateStatus',
      status: `⏭️ Skipping ${company.name}`,
      log: `Skipped ${company.name} (Workday)`
    });
    
    currentCompanyIndex++;
    await chrome.storage.local.set({ currentCompany: currentCompanyIndex });
    
    // Move to next after short delay
    setTimeout(() => processNextCompany(), 1000);
    return;
  }
  
  console.log(`Processing ${company.name}...`);
  
  // Notify popup
  chrome.runtime.sendMessage({
    action: 'updateStatus',
    status: `🔄 Processing ${company.name}`,
    log: `Opening ${company.name}...`
  });
  
  // Update progress
  const progress = (currentCompanyIndex / companies.length) * 100;
  chrome.runtime.sendMessage({
    action: 'updateProgress',
    progress
  });
  
  // Open company career page in new tab
  try {
    const tab = await chrome.tabs.create({ url: company.url, active: true });
    
    // Wait for page to load, then try to fill
    chrome.tabs.onUpdated.addListener(function listener(tabId, info) {
      if (tabId === tab.id && info.status === 'complete') {
        chrome.tabs.onUpdated.removeListener(listener);
        
        // Wait a bit for page to fully render
        setTimeout(async () => {
          // Inject and execute autofill
          try {
            await chrome.tabs.sendMessage(tab.id, { action: 'fillForm' });
            
            chrome.runtime.sendMessage({
              action: 'updateStatus',
              status: `✅ Filled ${company.name}`,
              log: `Completed ${company.name}`
            });
            
            // Update completed count
            const status = await chrome.storage.local.get(['completedCompanies']);
            const completed = (status.completedCompanies || 0) + 1;
            await chrome.storage.local.set({ completedCompanies: completed });
            
            // Move to next company after delay (give time to review/submit)
            setTimeout(() => {
              currentCompanyIndex++;
              chrome.storage.local.set({ currentCompany: currentCompanyIndex });
              processNextCompany();
            }, 5000); // 5 second delay between companies
            
          } catch (error) {
            console.error(`Failed to fill ${company.name}:`, error);
            
            chrome.runtime.sendMessage({
              action: 'updateStatus',
              status: `⚠️ Error on ${company.name}`,
              log: `Error: ${error.message}`
            });
            
            // Still move to next after delay
            setTimeout(() => {
              currentCompanyIndex++;
              chrome.storage.local.set({ currentCompany: currentCompanyIndex });
              processNextCompany();
            }, 3000);
          }
        }, 3000); // 3 second wait for page render
      }
    });
    
  } catch (error) {
    console.error(`Failed to open ${company.name}:`, error);
    
    // Move to next company
    currentCompanyIndex++;
    await chrome.storage.local.set({ currentCompany: currentCompanyIndex });
    setTimeout(() => processNextCompany(), 2000);
  }
}

// Complete automation
async function completeAutomation() {
  isAutomating = false;
  
  await chrome.storage.local.set({
    isAutomating: false,
    currentCompany: 0
  });
  
  const status = await chrome.storage.local.get(['completedCompanies', 'totalCompanies']);
  
  chrome.runtime.sendMessage({
    action: 'automationComplete',
    log: `🎉 Completed! Applied to ${status.completedCompanies}/${status.totalCompanies} companies`
  });
  
  console.log('Automation complete!');
}

// Initialize on startup
chrome.runtime.onStartup.addListener(async () => {
  await loadCompanies();
  await loadSettings();
});
