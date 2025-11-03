/**
 * SMART AUTOFILL CONSOLE SCRIPT - PRELOADED WITH PROFILE
 *
 * A self-persisting console script with pre-loaded profile data.
 * This version automatically loads Gokul's profile from embedded JSON.
 *
 * USAGE:
 * 1. Copy this entire script
 * 2. Open browser console (F12)
 * 3. Paste and press Enter
 * 4. Script will auto-fill forms immediately - no setup needed!
 */

(function() {
  'use strict';

  // Prevent multiple instances
  if (window.__AUTOFILL_LOADED__) {
    console.log('🤖 Autofill: Already loaded');
    return;
  }
  window.__AUTOFILL_LOADED__ = true;

  console.log('🚀 Smart Autofill Script Initialized (Preloaded Profile)');

  // ============================================================================
  // EMBEDDED PROFILE DATA - PRELOADED FROM profile.json
  // ============================================================================

  const PRELOADED_PROFILE = {
    // Login Credentials
    loginEmail: 'gocoool94leo@gmail.com',
    loginPassword: 'Gokulpkumar!23',
    password: 'Gokulpkumar!23',
    
    // Personal Info
    firstName: 'Gokul',
    lastName: 'Kumar',
    fullName: 'Gokul P Kumar',
    email: 'gocoool94leo@gmail.com',
    phone: '213 301 9692',
    phoneCountryCode: '+1',

    // Address
    address: '1200 W 36th Street',
    address2: '',
    city: 'Los Angeles',
    state: 'California',
    stateAbbreviation: 'CA',
    zipCode: '90007',
    country: 'United States',

    // Professional Links
    linkedIn: 'https://www.linkedin.com/in/gokul-pk-4b16b9345/',
    github: 'https://github.com/blackskyi',
    portfolio: 'https://portfolio-website-production-a276.up.railway.app/',
    website: '',

    // Work History
    currentCompany: 'University of Southern California',
    currentTitle: 'Research Assistant',
    yearsOfExperience: '5',

    // Education
    school: 'University of Southern California',
    degree: "Master's Degree",
    fieldOfStudy: 'Electrical Engineering',
    graduationYear: '2025',
    gpa: '3.7',

    // Additional Fields
    salary: '65',
    salaryExpectation: '65 USD/hr',
    salaryMinimum: '60 USD/hr',
    salaryMaximum: '75 USD/hr',
    annualSalary: '135000',
    startDate: '2025-05-15',
    availableStartDate: '2025-05-15',
    noticePeriod: 'Immediate',

    // Work Authorization
    workAuthorization: 'Yes',
    authorizedToWork: 'Yes (F1 OPT)',
    requireSponsorship: 'Yes',
    willingToRelocate: 'Yes',
    visaStatus: 'F-1 OPT',
    currentVisaStatus: 'OPT-EAD',
    usCitizen: 'No',
    legalRightToWork: 'Yes',
    sponsorshipNeeded: 'Yes',
    
    // Demographics (for EEO)
    gender: 'Male',
    ethnicity: 'Asian',
    race: 'Asian (Not Hispanic or Latino)',
    veteranStatus: 'I am not a veteran',
    disabilityStatus: 'No, I do not have a disability and have not had one in the past',

    // Additional Questions
    over18: 'Yes',
    criminalConviction: 'No',
    backgroundCheckConsent: 'Yes',
    drugTestConsent: 'Yes',
    previouslyApplied: 'No',
    previouslyEmployed: 'No',
    relativesAtCompany: 'No',
    referralSource: 'LinkedIn',
    howDidYouHear: 'LinkedIn',

    // Skills
    skills: 'SystemVerilog, UVM, Verilog, Python, Perl, C, C++, Verification',
    primarySkills: 'Verification, SystemVerilog, UVM',
    
    // Additional Info
    signature: 'Gokul P Kumar',
    citizenship: 'India',
    age: '31'
  };

  // ============================================================================
  // CONFIGURATION
  // ============================================================================

  const CONFIG = {
    storageKey: 'smartAutofillProfile',
    autoFillOnLoad: true,
    persistAcrossPages: true,
    highlightFields: true,
    debugMode: true
  };

  // ============================================================================
  // PROFILE STORAGE
  // ============================================================================

  class ProfileManager {
    constructor() {
      this.profile = this.loadOrUsePreloaded();
    }

    loadOrUsePreloaded() {
      try {
        const data = localStorage.getItem(CONFIG.storageKey);
        if (data) {
          const stored = JSON.parse(data);
          console.log('✅ Loaded profile from localStorage');
          return stored;
        } else {
          // Use preloaded profile and save it
          console.log('✅ Using preloaded profile data');
          this.save(PRELOADED_PROFILE);
          return PRELOADED_PROFILE;
        }
      } catch (error) {
        console.error('Failed to load profile:', error);
        console.log('✅ Falling back to preloaded profile');
        this.save(PRELOADED_PROFILE);
        return PRELOADED_PROFILE;
      }
    }

    save(profile) {
      try {
        localStorage.setItem(CONFIG.storageKey, JSON.stringify(profile));
        this.profile = profile;
        return true;
      } catch (error) {
        console.error('Failed to save profile:', error);
        return false;
      }
    }

    get(field) {
      return this.profile[field] || '';
    }

    getAll() {
      return this.profile;
    }

    update(field, value) {
      this.profile[field] = value;
      this.save(this.profile);
    }

    clear() {
      localStorage.removeItem(CONFIG.storageKey);
      this.profile = PRELOADED_PROFILE;
      console.log('🗑️ Profile cleared - reset to preloaded data');
    }

    isConfigured() {
      return this.profile.firstName && this.profile.lastName && this.profile.email;
    }
  }

  // ============================================================================
  // FIELD DETECTION & MAPPING
  // ============================================================================

  class FieldDetector {
    constructor() {
      // Comprehensive field patterns - EXPANDED FOR MORE COVERAGE
      this.fieldMappings = {
        // Login Credentials
        loginEmail: ['login-email', 'loginemail', 'signin-email', 'account-email', 'username', 'user-name', 'user_name', 'login', 'signin', 'sign-in'],
        loginPassword: ['login-password', 'loginpassword', 'signin-password', 'account-password'],
        password: ['password', 'passwd', 'pass', 'pwd', 'user-password', 'user_password'],
        
        firstName: ['firstname', 'first_name', 'fname', 'given-name', 'givenname', 'first-name', 'forename', 'first'],
        lastName: ['lastname', 'last_name', 'lname', 'family-name', 'familyname', 'surname', 'last-name', 'last'],
        fullName: ['fullname', 'full_name', 'name', 'full-name', 'your-name', 'applicant-name', 'legal-name', 'legalname'],
        email: ['email', 'e-mail', 'emailaddress', 'email_address', 'mail', 'email-address', 'e_mail'],
        phone: ['phone', 'telephone', 'mobile', 'phonenumber', 'phone_number', 'tel', 'cell', 'phone-number', 'contact', 'contact-number'],
        phoneCountryCode: ['country-code', 'countrycode', 'phone-country', 'dialcode'],

        address: ['address', 'street', 'address1', 'addressline1', 'address-1', 'street-address', 'address_line_1', 'street1'],
        address2: ['address2', 'addressline2', 'address-2', 'apt', 'suite', 'unit', 'address_line_2', 'street2'],
        city: ['city', 'town', 'locality', 'municipality'],
        state: ['state', 'province', 'region', 'stateprovince', 'state-province'],
        zipCode: ['zip', 'zipcode', 'postal', 'postalcode', 'postcode', 'zip-code', 'postal-code', 'zip_code'],
        country: ['country', 'nation', 'nationality', 'country-of-residence'],

        linkedIn: ['linkedin', 'linked-in', 'linkedinurl', 'linkedin-url', 'linkedin_url', 'linkedin-profile'],
        github: ['github', 'githuburl', 'github-url', 'github_url'],
        portfolio: ['portfolio', 'portfoliourl', 'portfolio-url', 'personal-website'],
        website: ['website', 'personalwebsite', 'url', 'web-site', 'personal-website', 'homepage'],

        currentCompany: ['company', 'employer', 'current-company', 'organization', 'current_company', 'current-employer'],
        currentTitle: ['title', 'jobtitle', 'position', 'current-title', 'job-title', 'role', 'current-position'],
        yearsOfExperience: ['experience', 'years-experience', 'years_experience', 'yearsofexperience', 'years-of-experience', 'total-experience', 'work-experience'],

        school: ['school', 'university', 'college', 'institution', 'education', 'educational-institution'],
        degree: ['degree', 'education-level', 'qualification', 'highest-degree', 'degree-level'],
        fieldOfStudy: ['major', 'field-of-study', 'study', 'discipline', 'field-study', 'area-of-study', 'concentration'],
        graduationYear: ['graduation', 'grad-year', 'graduation-year', 'year-graduated', 'graduation-date', 'completed-year'],
        gpa: ['gpa', 'grade', 'gradepoint', 'grade-point-average', 'cgpa'],

        salary: ['salary', 'compensation', 'expected-salary', 'desired-salary', 'pay', 'rate', 'hourly-rate'],
        salaryExpectation: ['salary-expectation', 'expected-compensation', 'desired-compensation', 'target-salary'],
        salaryMinimum: ['minimum-salary', 'salary-minimum', 'min-salary', 'lowest-salary'],
        salaryMaximum: ['maximum-salary', 'salary-maximum', 'max-salary', 'highest-salary'],
        annualSalary: ['annual-salary', 'yearly-salary', 'annual-compensation', 'base-salary'],
        startDate: ['start-date', 'startdate', 'available', 'availability', 'start_date', 'available-start', 'join-date'],
        availableStartDate: ['available-start-date', 'earliest-start', 'when-can-start', 'availability-date'],
        noticePeriod: ['notice-period', 'notice', 'notice-period-weeks', 'availability-notice'],

        workAuthorization: ['authorization', 'work-authorization', 'authorized', 'eligible', 'legally-authorized', 'work-auth'],
        authorizedToWork: ['authorized-to-work', 'authorized-work', 'legal-work-authorization', 'work-eligibility'],
        requireSponsorship: ['sponsorship', 'visa', 'require-sponsorship', 'visa-sponsorship', 'need-sponsorship', 'require-visa'],
        willingToRelocate: ['relocate', 'relocation', 'willing-to-relocate', 'move', 'willing-relocate'],
        visaStatus: ['visa-status', 'immigration-status', 'visa-type', 'current-visa'],
        currentVisaStatus: ['current-visa-status', 'current-immigration-status'],
        usCitizen: ['us-citizen', 'uscitizen', 'citizen', 'citizenship-status', 'american-citizen'],
        legalRightToWork: ['legal-right-to-work', 'right-to-work', 'legally-eligible'],
        sponsorshipNeeded: ['sponsorship-needed', 'need-sponsorship', 'require-sponsorship-now'],

        gender: ['gender', 'sex'],
        ethnicity: ['ethnicity', 'ethnic', 'race-ethnicity', 'ethnic-background'],
        race: ['race', 'racial', 'racial-background'],
        veteranStatus: ['veteran', 'veteran-status', 'military', 'military-status', 'protected-veteran'],
        disabilityStatus: ['disability', 'disability-status', 'disabled', 'disability-disclosure'],

        over18: ['over-18', 'over18', 'age-18', '18-years', 'at-least-18', 'over-age-18'],
        criminalConviction: ['criminal', 'conviction', 'criminal-conviction', 'felony', 'criminal-record'],
        backgroundCheckConsent: ['background-check', 'background-consent', 'consent-background', 'authorization-background'],
        drugTestConsent: ['drug-test', 'drug-screen', 'drug-test-consent', 'consent-drug'],
        previouslyApplied: ['previously-applied', 'applied-before', 'past-application'],
        previouslyEmployed: ['previously-employed', 'worked-before', 'former-employee', 'past-employee'],
        relativesAtCompany: ['relatives', 'family', 'relatives-employed', 'family-members'],
        referralSource: ['referral', 'source', 'referral-source', 'how-hear', 'heard-about'],
        howDidYouHear: ['how-did-you-hear', 'how-hear', 'source', 'learned-about'],

        skills: ['skills', 'technical-skills', 'key-skills', 'expertise'],
        primarySkills: ['primary-skills', 'core-skills', 'main-skills'],
        signature: ['signature', 'sign', 'electronic-signature', 'e-signature', 'digital-signature'],
        citizenship: ['citizenship', 'country-of-citizenship', 'citizen-of'],
        age: ['age', 'date-of-birth', 'dob', 'birth-date']
      };
    }

    findAllFormFields() {
      const inputs = document.querySelectorAll('input:not([type="hidden"]):not([type="submit"]):not([type="button"]):not([type="image"])');
      const textareas = document.querySelectorAll('textarea');
      const selects = document.querySelectorAll('select');

      const fields = [];

      [...inputs, ...textareas, ...selects].forEach(element => {
        if (element.disabled || element.readOnly) return;

        const fieldInfo = this.detectFieldType(element);
        if (fieldInfo.type) {
          fields.push({
            element,
            type: fieldInfo.type,
            label: fieldInfo.label,
            confidence: fieldInfo.confidence
          });
        }
      });

      return fields;
    }

    detectFieldType(element) {
      const name = (element.name || '').toLowerCase();
      const id = (element.id || '').toLowerCase();
      const placeholder = (element.placeholder || '').toLowerCase();
      const type = (element.type || '').toLowerCase();
      const ariaLabel = (element.getAttribute('aria-label') || '').toLowerCase();
      const className = (element.className || '').toLowerCase();

      const label = this.findLabel(element);

      const combined = `${name} ${id} ${placeholder} ${label} ${ariaLabel} ${className}`.toLowerCase();

      // Try to match against field patterns
      for (const [fieldType, patterns] of Object.entries(this.fieldMappings)) {
        for (const pattern of patterns) {
          if (combined.includes(pattern)) {
            return {
              type: fieldType,
              label: label || placeholder || name || id,
              confidence: this.calculateConfidence(combined, pattern)
            };
          }
        }
      }

      // Fallback to input type
      if (type === 'email') return { type: 'email', label, confidence: 1.0 };
      if (type === 'tel') return { type: 'phone', label, confidence: 1.0 };
      if (type === 'url') return { type: 'website', label, confidence: 0.5 };

      return { type: null, label, confidence: 0 };
    }

    findLabel(element) {
      if (element.id) {
        const label = document.querySelector(`label[for="${element.id}"]`);
        if (label) return label.innerText.trim();
      }

      const parentLabel = element.closest('label');
      if (parentLabel) return parentLabel.innerText.trim();

      const labelledBy = element.getAttribute('aria-labelledby');
      if (labelledBy) {
        const labelEl = document.getElementById(labelledBy);
        if (labelEl) return labelEl.innerText.trim();
      }

      const prevSibling = element.previousElementSibling;
      if (prevSibling && prevSibling.tagName === 'LABEL') {
        return prevSibling.innerText.trim();
      }

      return '';
    }

    calculateConfidence(text, pattern) {
      if (text.split(' ')[0] === pattern || text.split(' ')[1] === pattern) {
        return 1.0;
      }
      return 0.7;
    }
  }

  // ============================================================================
  // FORM FILLER
  // ============================================================================

  class FormFiller {
    constructor(profileManager, fieldDetector) {
      this.profileManager = profileManager;
      this.fieldDetector = fieldDetector;
      this.filledFields = [];
    }

    async fillForm() {
      if (!this.profileManager.isConfigured()) {
        console.warn('⚠️ Profile not configured');
        return { success: false, message: 'Profile not configured', filled: 0, total: 0 };
      }

      const fields = this.fieldDetector.findAllFormFields();

      if (fields.length === 0) {
        console.log('ℹ️ No fillable fields found on this page');
        return { success: false, message: 'No fields found', filled: 0, total: 0 };
      }

      console.log(`📝 Found ${fields.length} fillable fields`);

      let filledCount = 0;
      this.filledFields = [];

      for (const field of fields) {
        const value = this.profileManager.get(field.type);

        if (value && this.fillField(field, value)) {
          filledCount++;
          this.filledFields.push(field);

          if (CONFIG.highlightFields) {
            this.highlightField(field.element);
          }

          if (CONFIG.debugMode) {
            console.log(`✓ Filled ${field.type}: "${value}" (${field.label})`);
          }
        }
      }

      const message = `Filled ${filledCount}/${fields.length} fields`;
      console.log(`✅ ${message}`);

      return {
        success: true,
        message,
        filled: filledCount,
        total: fields.length,
        fields: this.filledFields
      };
    }

    fillField(field, value) {
      const element = field.element;

      try {
        if (element.tagName === 'SELECT') {
          return this.fillSelect(element, value);
        } else if (element.type === 'checkbox' || element.type === 'radio') {
          return this.fillCheckboxRadio(element, value);
        } else {
          return this.fillInput(element, value);
        }
      } catch (error) {
        console.error(`Failed to fill field ${field.type}:`, error);
        return false;
      }
    }

    fillInput(element, value) {
      element.value = value;

      const events = ['input', 'change', 'blur', 'keyup', 'keydown'];
      events.forEach(eventType => {
        const event = new Event(eventType, { bubbles: true, cancelable: true });
        element.dispatchEvent(event);
      });

      const inputEvent = new InputEvent('input', {
        bubbles: true,
        cancelable: true,
        data: value
      });
      element.dispatchEvent(inputEvent);

      return true;
    }

    fillSelect(element, value) {
      const options = Array.from(element.options);

      // Create alternate values to try (e.g., "California" and "CA")
      const valuesToTry = [value];
      
      // State abbreviation mapping
      const stateMap = {
        'california': 'CA', 'CA': 'California',
        'texas': 'TX', 'TX': 'Texas',
        'washington': 'WA', 'WA': 'Washington',
        'new york': 'NY', 'NY': 'New York',
        'florida': 'FL', 'FL': 'Florida',
        'illinois': 'IL', 'IL': 'Illinois',
        'pennsylvania': 'PA', 'PA': 'Pennsylvania',
        'ohio': 'OH', 'OH': 'Ohio',
        'georgia': 'GA', 'GA': 'Georgia',
        'north carolina': 'NC', 'NC': 'North Carolina',
        'michigan': 'MI', 'MI': 'Michigan',
        'new jersey': 'NJ', 'NJ': 'New Jersey',
        'virginia': 'VA', 'VA': 'Virginia',
        'massachusetts': 'MA', 'MA': 'Massachusetts',
        'arizona': 'AZ', 'AZ': 'Arizona',
        'tennessee': 'TN', 'TN': 'Tennessee',
        'indiana': 'IN', 'IN': 'Indiana',
        'missouri': 'MO', 'MO': 'Missouri',
        'maryland': 'MD', 'MD': 'Maryland',
        'wisconsin': 'WI', 'WI': 'Wisconsin',
        'colorado': 'CO', 'CO': 'Colorado',
        'minnesota': 'MN', 'MN': 'Minnesota',
        'south carolina': 'SC', 'SC': 'South Carolina',
        'alabama': 'AL', 'AL': 'Alabama',
        'louisiana': 'LA', 'LA': 'Louisiana',
        'kentucky': 'KY', 'KY': 'Kentucky',
        'oregon': 'OR', 'OR': 'Oregon',
        'oklahoma': 'OK', 'OK': 'Oklahoma',
        'connecticut': 'CT', 'CT': 'Connecticut',
        'utah': 'UT', 'UT': 'Utah',
        'iowa': 'IA', 'IA': 'Iowa',
        'nevada': 'NV', 'NV': 'Nevada',
        'arkansas': 'AR', 'AR': 'Arkansas',
        'mississippi': 'MS', 'MS': 'Mississippi',
        'kansas': 'KS', 'KS': 'Kansas',
        'new mexico': 'NM', 'NM': 'New Mexico',
        'nebraska': 'NE', 'NE': 'Nebraska',
        'west virginia': 'WV', 'WV': 'West Virginia',
        'idaho': 'ID', 'ID': 'Idaho',
        'hawaii': 'HI', 'HI': 'Hawaii',
        'new hampshire': 'NH', 'NH': 'New Hampshire',
        'maine': 'ME', 'ME': 'Maine',
        'montana': 'MT', 'MT': 'Montana',
        'rhode island': 'RI', 'RI': 'Rhode Island',
        'delaware': 'DE', 'DE': 'Delaware',
        'south dakota': 'SD', 'SD': 'South Dakota',
        'north dakota': 'ND', 'ND': 'North Dakota',
        'alaska': 'AK', 'AK': 'Alaska',
        'vermont': 'VT', 'VT': 'Vermont',
        'wyoming': 'WY', 'WY': 'Wyoming'
      };
      
      // Add alternate state value if applicable
      const lowerValue = value.toLowerCase();
      if (stateMap[lowerValue]) {
        valuesToTry.push(stateMap[lowerValue]);
      }

      // Try exact matches first
      for (const tryValue of valuesToTry) {
        let matchingOption = options.find(opt =>
          opt.value.toLowerCase() === tryValue.toLowerCase() ||
          opt.text.toLowerCase() === tryValue.toLowerCase()
        );
        
        if (matchingOption) {
          element.value = matchingOption.value;
          element.dispatchEvent(new Event('change', { bubbles: true }));
          return true;
        }
      }

      // Try partial matches
      for (const tryValue of valuesToTry) {
        let matchingOption = options.find(opt =>
          opt.value.toLowerCase().includes(tryValue.toLowerCase()) ||
          opt.text.toLowerCase().includes(tryValue.toLowerCase()) ||
          tryValue.toLowerCase().includes(opt.value.toLowerCase()) ||
          tryValue.toLowerCase().includes(opt.text.toLowerCase())
        );
        
        if (matchingOption) {
          element.value = matchingOption.value;
          element.dispatchEvent(new Event('change', { bubbles: true }));
          return true;
        }
      }

      return false;
    }

    fillCheckboxRadio(element, value) {
      const normalizedValue = String(value).toLowerCase();
      const shouldCheck = ['yes', 'true', '1', 'on'].includes(normalizedValue);

      if (element.checked !== shouldCheck) {
        element.checked = shouldCheck;
        element.dispatchEvent(new Event('change', { bubbles: true }));
        return true;
      }

      return false;
    }

    highlightField(element) {
      const originalBg = element.style.backgroundColor;
      element.style.backgroundColor = '#c8e6c9';
      element.style.transition = 'background-color 0.3s';

      setTimeout(() => {
        element.style.backgroundColor = originalBg;
      }, 2000);
    }

    clearHighlights() {
      this.filledFields.forEach(field => {
        field.element.style.backgroundColor = '';
      });
    }
  }

  // ============================================================================
  // PERSISTENCE MANAGER
  // ============================================================================

  class PersistenceManager {
    constructor() {
      this.scriptCode = null;
      this.isMonitoring = false;
    }

    enable() {
      if (!CONFIG.persistAcrossPages) return;

      this.injectSelfIntoPage();
      this.monitorNavigation();
      console.log('🔄 Persistence enabled');
    }

    injectSelfIntoPage() {
      try {
        const scriptCode = document.currentScript?.textContent ||
                          document.querySelector('script')?.textContent || '';

        if (scriptCode) {
          localStorage.setItem('__AUTOFILL_SCRIPT__', scriptCode);
        }
      } catch (e) {
        console.warn('Could not store script code:', e);
      }
    }

    monitorNavigation() {
      if (this.isMonitoring) return;
      this.isMonitoring = true;

      const originalPushState = history.pushState;
      const originalReplaceState = history.replaceState;

      history.pushState = function(...args) {
        originalPushState.apply(this, args);
        window.dispatchEvent(new Event('locationchange'));
      };

      history.replaceState = function(...args) {
        originalReplaceState.apply(this, args);
        window.dispatchEvent(new Event('locationchange'));
      };

      window.addEventListener('popstate', () => {
        window.dispatchEvent(new Event('locationchange'));
      });

      window.addEventListener('locationchange', () => {
        setTimeout(() => this.reinitialize(), 1000);
      });

      window.addEventListener('load', () => {
        setTimeout(() => this.reinitialize(), 1000);
      });
    }

    reinitialize() {
      console.log('🔄 Page changed - reinitializing...');
      window.__AUTOFILL_LOADED__ = false;

      const scriptCode = localStorage.getItem('__AUTOFILL_SCRIPT__');
      if (scriptCode) {
        try {
          eval(scriptCode);
        } catch (e) {
          console.error('Failed to reinitialize:', e);
        }
      }
    }
  }

  // ============================================================================
  // UI MANAGER
  // ============================================================================

  class UIManager {
    constructor(autofillManager) {
      this.autofillManager = autofillManager;
      this.buttonAdded = false;
    }

    addFloatingButton() {
      if (this.buttonAdded || document.getElementById('smart-autofill-btn')) {
        return;
      }

      const button = document.createElement('button');
      button.id = 'smart-autofill-btn';
      button.innerHTML = '🤖 Auto-fill';
      button.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        z-index: 999999;
        padding: 12px 24px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        border: none;
        border-radius: 30px;
        font-size: 14px;
        font-weight: bold;
        cursor: pointer;
        box-shadow: 0 4px 15px rgba(0,0,0,0.3);
        transition: all 0.3s ease;
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      `;

      button.addEventListener('mouseenter', () => {
        button.style.transform = 'scale(1.05) translateY(-2px)';
        button.style.boxShadow = '0 6px 20px rgba(0,0,0,0.4)';
      });

      button.addEventListener('mouseleave', () => {
        button.style.transform = 'scale(1) translateY(0)';
        button.style.boxShadow = '0 4px 15px rgba(0,0,0,0.3)';
      });

      button.addEventListener('click', async () => {
        button.innerHTML = '⏳ Filling...';
        button.disabled = true;

        const result = await this.autofillManager.fill();

        if (result.success) {
          button.innerHTML = `✅ ${result.filled}/${result.total} filled`;
          button.style.background = '#4CAF50';
        } else {
          button.innerHTML = '❌ ' + result.message;
          button.style.background = '#f44336';
        }

        button.disabled = false;

        setTimeout(() => {
          button.innerHTML = '🤖 Auto-fill';
          button.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
        }, 3000);
      });

      document.body.appendChild(button);
      this.buttonAdded = true;
    }

    removeFloatingButton() {
      const button = document.getElementById('smart-autofill-btn');
      if (button) {
        button.remove();
        this.buttonAdded = false;
      }
    }
  }

  // ============================================================================
  // MAIN AUTOFILL MANAGER
  // ============================================================================

  class AutofillManager {
    constructor() {
      this.profileManager = new ProfileManager();
      this.fieldDetector = new FieldDetector();
      this.formFiller = new FormFiller(this.profileManager, this.fieldDetector);
      this.persistenceManager = new PersistenceManager();
      this.uiManager = new UIManager(this);
    }

    async initialize() {
      console.log('🚀 Smart Autofill: Initializing with preloaded profile...');

      this.persistenceManager.enable();

      console.log('✅ Profile loaded:', {
        name: `${this.profileManager.get('firstName')} ${this.profileManager.get('lastName')}`,
        email: this.profileManager.get('email'),
        phone: this.profileManager.get('phone')
      });

      setTimeout(() => {
        this.uiManager.addFloatingButton();
      }, 1000);

      if (CONFIG.autoFillOnLoad && this.profileManager.isConfigured()) {
        setTimeout(() => {
          this.fill();
        }, 2000);
      }
    }

    async fill() {
      return await this.formFiller.fillForm();
    }

    set(field, value) {
      this.profileManager.update(field, value);

      if (field === 'firstName' || field === 'lastName') {
        const firstName = this.profileManager.get('firstName');
        const lastName = this.profileManager.get('lastName');
        this.profileManager.update('fullName', `${firstName} ${lastName}`.trim());
      }
    }

    get(field) {
      return field ? this.profileManager.get(field) : this.profileManager.getAll();
    }

    clear() {
      this.profileManager.clear();
    }

    detect() {
      const fields = this.fieldDetector.findAllFormFields();
      console.log(`Found ${fields.length} fields:`);
      console.table(fields.map(f => ({
        type: f.type,
        label: f.label,
        confidence: f.confidence,
        tag: f.element.tagName
      })));
      return fields;
    }

    status() {
      console.log('📊 Autofill Status');
      console.log('─────────────────────────────────────');
      console.log('Profile configured:', this.profileManager.isConfigured());
      console.log('Auto-fill on load:', CONFIG.autoFillOnLoad);
      console.log('Persistence enabled:', CONFIG.persistAcrossPages);
      console.log('Debug mode:', CONFIG.debugMode);
      console.log('─────────────────────────────────────');
      console.log('Current profile:', this.profileManager.getAll());
    }

    config(settings) {
      Object.assign(CONFIG, settings);
      console.log('⚙️ Config updated:', CONFIG);
    }
  }

  // ============================================================================
  // INITIALIZE
  // ============================================================================

  const manager = new AutofillManager();

  window.autofill = {
    fill: () => manager.fill(),
    set: (field, value) => manager.set(field, value),
    get: (field) => manager.get(field),
    clear: () => manager.clear(),
    detect: () => manager.detect(),
    status: () => manager.status(),
    config: (settings) => manager.config(settings)
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => manager.initialize());
  } else {
    manager.initialize();
  }

  // ============================================================================
  
  // =======================================================================
  // CHROME EXTENSION MESSAGE LISTENER
  // =======================================================================
  
  // Listen for messages from background script
  chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    console.log('📨 Received message:', message);
    
    if (message.action === 'fillForm') {
      console.log('🚀 Starting autofill from extension...');
      
      // Wait a moment for page to be ready
      setTimeout(() => {
        try {
          const result = manager.fill();
          console.log('✅ Autofill completed:', result);
          
          sendResponse({
            success: true,
            filled: result.filled,
            message: `Filled ${result.filled} fields`
          });
        } catch (error) {
          console.error('❌ Autofill error:', error);
          
          sendResponse({
            success: false,
            error: error.message
          });
        }
      }, 1000);
      
      // Return true to indicate async response
      return true;
    }
    
    if (message.action === 'detectFields') {
      const detected = manager.detect();
      sendResponse({ success: true, fields: detected });
    }
    
    if (message.action === 'getStatus') {
      const status = manager.status();
      sendResponse({ success: true, status });
    }
  });

  // WELCOME MESSAGE
  // ============================================================================

  setTimeout(() => {
    console.log('\n%c🤖 SMART AUTOFILL LOADED (PRELOADED PROFILE)', 'color: #667eea; font-size: 20px; font-weight: bold;');
    console.log('%c─────────────────────────────────────', 'color: #667eea;');
    console.log('%c✅ Profile: Gokul P Kumar', 'color: #4CAF50; font-weight: bold;');
    console.log('%c✅ Email: gocoolpkumar@gmail.com', 'color: #4CAF50;');
    console.log('%c✅ Ready to auto-fill!', 'color: #4CAF50; font-weight: bold;');
    console.log('%c─────────────────────────────────────', 'color: #667eea;');
    console.log('%cCommands:', 'color: #764ba2; font-weight: bold;');
    console.log('%c  autofill.fill()   %c- Fill current form', 'color: cyan;', 'color: gray;');
    console.log('%c  autofill.detect() %c- Detect form fields', 'color: cyan;', 'color: gray;');
    console.log('%c  autofill.status() %c- View status', 'color: cyan;', 'color: gray;');
    console.log('%c─────────────────────────────────────', 'color: #667eea;');
  }, 100);

})();
