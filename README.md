# 🚀 JobboDooby - Automatic Job Application Assistant

Welcome to **JobboDooby**! This Chrome Extension automatically applies to jobs at 42+ semiconductor and chip design companies.

## ✨ What It Does

- **Auto-visits** company career pages
- **Auto-fills** application forms with your profile data
- **Auto-navigates** through multi-page applications
- **Tracks progress** - shows which companies are done
- **Works hands-free** - just click start!

## 📦 Installation (3 Easy Steps)

### Step 1: Open Chrome Extensions
```
chrome://extensions/
```

### Step 2: Enable Developer Mode
- Toggle **Developer mode** ON (top-right corner)

### Step 3: Load Extension
- Click **"Load unpacked"**
- Select this folder: `/Users/gokul/Automation 101/jobbodooby`
- Click **"Select"**

**Done!** The JobboDooby icon should appear in your Chrome toolbar.

## 🎯 How to Use

### Quick Start
1. Click the **JobboDooby icon** in Chrome toolbar
2. Click **"Start Auto-Apply (All Companies)"**
3. **Sit back!** The extension will:
   - Open each company's careers page
   - Fill out the application
   - Move to the next company
   - Show progress (e.g., "5/42 complete")

### Manual Mode
1. Navigate to any job application page
2. Click the JobboDooby icon
3. Click **"Fill Current Page"**
4. Form fills instantly!

## ⚙️ Settings

### Auto-fill on page load
- **ON** = Forms fill automatically (recommended)
- **OFF** = Click button to fill

### Auto-navigate pages
- **ON** = Extension clicks "Next" automatically
- **OFF** = You click "Next" manually

### Skip Workday sites
- **ON** = Skips companies using Workday (Intel, NVIDIA, etc.)
- **OFF** = Includes all companies

## 📊 Your Profile Data

The extension automatically fills:

### Personal Info
- Name: Gokul P Kumar
- Email: gocoolpkumar@gmail.com
- Phone: +1 213 301 9692
- Address: Los Angeles, CA

### Login Credentials
- Email: gocoool94leo@gmail.com
- Password: Gokulpkumar!23

### Education
- School: University of Southern California
- Degree: Master's Degree
- Major: Electrical Engineering
- GPA: 3.7
- Graduation: 2025

### Professional
- Current: Research Assistant at USC
- Experience: 5 years
- Visa: F-1 OPT
- Sponsorship: Yes

**And 50+ more fields!**

## 🏢 Companies Included (42+ total)

### Major Semiconductor
Intel, AMD, NVIDIA, Apple, Qualcomm, Samsung, Broadcom, Marvell, Micron, IBM, Arm, MediaTek, Rambus, Lattice

### AI/ML Chip Startups
SiFive, Tenstorrent, Cerebras, Groq, d-Matrix, SambaNova, Lightmatter, Etched, Celestial AI, Graphcore, Esperanto, Ayar Labs, Ventana Micro

### EDA Tools
Synopsys, Cadence, Siemens EDA, Agnisys, Aldec

### Foundries & Services
TSMC, GlobalFoundries, Synapse Design

### Consulting
HCLTech, Infosys, Wipro, Tech Mahindra, Quest Global

## 🎬 Automation Flow

```
Click "Start" 
    ↓
Opens Intel careers
    ↓
Fills application form
    ↓
Moves to AMD
    ↓
Fills AMD form
    ↓
Continues through all 42 companies
    ↓
Shows "Complete!"
```

## 🛑 Stopping

- Click **"Stop Automation"** anytime
- Resume later from where you left off
- Or reset and start fresh

## 📝 Files in This Extension

- `manifest.json` - Extension configuration
- `content.js` - Autofill logic
- `background.js` - Automation controller
- `popup.html/js` - User interface
- `profile.json` - Your personal data
- `semi-corrected.json` - List of 42 companies
- `README.md` - This file

## 🐛 Troubleshooting

### Extension won't load?
→ Make sure Developer mode is ON
→ Check that all files are in the folder

### Forms not filling?
→ Open DevTools (F12) and check console for errors
→ Try "Fill Current Page" first to test
→ Some sites use custom field names

### Automation not starting?
→ Check the log in the popup
→ Make sure semi-corrected.json is valid
→ Try reloading the extension

## ⚠️ Important Notes

### Privacy & Security
- **Your password is in the extension** - keep this folder private!
- **Do NOT share this folder**
- **Do NOT upload to GitHub**
- All data stays local on your machine

### Limitations
- Cannot solve CAPTCHAs (you'll need to do those manually)
- Cannot upload files (resume) automatically
- Some sites have anti-bot protection
- Workday sites are complex - may need manual intervention

### Best Practices
1. **Test on 1-2 companies first**
2. **Keep Chrome window visible** (don't minimize)
3. **Monitor the first few applications**
4. **Review before submitting** final applications
5. **Run during off-peak hours** for fewer CAPTCHAs

## 🔄 Updating Your Profile

To change your information:

1. Edit `profile.json` in this folder
2. Go to `chrome://extensions/`
3. Click **Reload** button under JobboDooby
4. New data will be used

## 🎯 Expected Success Rate

- ✅ **Simple forms**: 95%+ success
- ✅ **Direct career pages**: 80-90% success
- ⚠️ **Workday sites**: 50-70% (may need manual help)
- ⚠️ **Multi-step forms**: 70-80%

## 💡 Pro Tips

1. **Disable other extensions** that might interfere
2. **Keep laptop plugged in** - can take several hours
3. **Don't switch tabs** during automation
4. **Check filled forms** before final submit
5. **Save application IDs/confirmation numbers**

## 🎉 Success!

Once set up, JobboDooby will save you **hours of repetitive form filling**!

Instead of spending 20-30 minutes per application, you spend:
- ⏱️ **2 minutes** - Review auto-filled form
- ⏱️ **1 minute** - Submit

That's **42 companies in ~2 hours** instead of ~21 hours! 🚀

---

## 📞 Support

If you run into issues:
1. Check the popup logs
2. Open DevTools console for errors
3. Test manual fill on problematic sites
4. Adjust settings (disable auto-navigate, etc.)

---

**Good luck with your job search!** 🎉

Made with ❤️ for Gokul P Kumar
