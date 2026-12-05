export const DEMO_EXAMPLES = [
  {
    id: "digital_arrest",
    label: "1. Digital Arrest",
    text: "This is Inspector Sharma from CBI. You are under digital arrest. Do not disconnect. Call +84 912 345 678 immediately."
  },
  {
    id: "bank_kyc",
    label: "2. Bank KYC Scam",
    text: "Your SBI account will be blocked today. Update KYC now: http://sbi-kyc-update.xyz/login or call +92 300 1234567. VM-SBIINB"
  },
  {
    id: "fake_job",
    label: "3. Fake Job Offer",
    text: "Work from home! Earn Rs 5000 per day. Join t.me/easyearn. Pay Rs 500 registration fee. Contact hr.jobs@gmail.com."
  },
  {
    id: "courier",
    label: "4. Courier Scam",
    text: "FedEx Alert: Your parcel has been held by customs due to illegal items. Pay customs clearance fee within 24 hours at http://fedex-customs-verify.top/claim or call +62 812 3456 7890."
  },
  {
    id: "lottery",
    label: "5. Lottery Scam",
    text: "Congratulations! You won a Rs 25,00,000 KBC lucky draw reward. Claim your prize immediately: https://bit.ly/3claim-prize or WhatsApp +92 321 9876543."
  },
  {
    id: "genuine",
    label: "6. Genuine-looking Contact",
    text: "Your SBI statement for account ending 4321 is ready. Visit https://www.onlinesbi.sbi or open the official YONO SBI app. Do not share OTP with anyone."
  }
];

export const GUIDED_EXAMPLES = [
  {
    id: "foreign_wa",
    label: "Foreign WhatsApp (+84)",
    channel: "WhatsApp",
    identity: "Someone Else",
    primaryInput: "+84 912 345 678",
    details: "",
    checks: { unexpected: false, authority: false, action: false }
  },
  {
    id: "official_sbi",
    label: "Official SBI Website",
    channel: "Website or Advertisement",
    identity: "Bank",
    primaryInput: "https://www.onlinesbi.sbi",
    details: "",
    checks: { unexpected: false, authority: false, action: false }
  },
  {
    id: "normal_in",
    label: "Normal Indian Number",
    channel: "Phone Call",
    identity: "Someone Else",
    primaryInput: "+91 98765 43210",
    details: "",
    checks: { unexpected: false, authority: false, action: false }
  }
];

export const TICKER_ITEMS = [
  { before: "Your SBI account will be ", highlight: "blocked today", tone: "red", after: "." },
  { before: "You are under ", highlight: "digital arrest", tone: "red", after: "." },
  { before: "", highlight: "Earn Rs 5,000", tone: "amber", after: " every day from home." },
  { before: "Your ", highlight: "parcel has been held", tone: "amber", after: " by customs." },
  { before: "", highlight: "Update your KYC immediately", tone: "red", after: "." },
  { before: "Your electricity connection will be ", highlight: "disconnected", tone: "red", after: "." }
];

export const CHANNEL_ADVICE = {
  "Phone Call": [
    "Hang up immediately when pressured or threatened.",
    "Do not trust caller ID alone — numbers can be spoofed.",
    "Do not follow unexpected keypad instructions (e.g., pressing 1 or *21*).",
    "Independently contact the real organization using a number from their official website or card."
  ],
  "SMS": [
    "Do not click unexpected KYC, refund, or account-block links.",
    "Sender IDs can be misleading or imitated.",
    "Use the organization's official app instead of links inside SMS."
  ],
  "WhatsApp": [
    "Profile photos and display names can be copied easily.",
    "Be cautious of unexpected foreign contacts (+92, +84, +62, etc.).",
    "Avoid suspicious task, part-time job, and investment groups.",
    "Never share OTPs, Aadhaar/PAN photos, or sensitive documents."
  ],
  "Video Call": [
    "Do not comply with 'digital arrest' threats — no Indian agency arrests people on video calls.",
    "Faces, uniforms, and police-station backgrounds can be manipulated.",
    "End the call and verify independently.",
    "Do not treat visual checks or 'deepfake tests' as proof of authenticity."
  ],
  "Email": [
    "Inspect the actual sender domain after the @ symbol, not just the display name.",
    "Avoid unexpected attachments or login links.",
    "Independently verify urgent financial or HR requests."
  ],
  "Website or Advertisement": [
    "HTTPS (the padlock icon) only means traffic is encrypted — it does not establish authenticity.",
    "Carefully inspect the exact domain spelling before entering any data.",
    "Navigate independently to the official website by typing the address yourself."
  ]
};

export const IDENTITY_ADVICE = {
  "Bank": [
    "Use your bank's official mobile app or call the customer care number printed on the back of your debit/credit card."
  ],
  "Police / CBI / Court": [
    "Contact the nearest police station independently.",
    "Do not comply with digital arrest or online interrogation threats.",
    "Use 112 for emergencies or 1930 for cyber fraud."
  ],
  "Courier": [
    "Visit the courier's official website independently and enter your own tracking number."
  ],
  "Job / Investment": [
    "Check the organization's official careers page or SEBI registration.",
    "Be cautious of registration fees, security deposits, and guaranteed daily returns."
  ],
  "Family or Friend": [
    "Hang up and call their saved phone number directly.",
    "Ask a personal question only they can answer or use a family safe word."
  ],
  "Government / Tax": [
    "Navigate independently to the relevant official .gov.in or .nic.in website."
  ],
  "Someone Else": [
    "Locate independent official contact details before replying or sending money."
  ]
};

export const SCAM_AWARENESS_CARDS = [
  {
    title: "Digital Arrest Scams",
    description: "Fraudsters impersonate CBI, police, or customs on video calls and claim you are under 'digital arrest' to extort money.",
    tip: "Indian law has no 'digital arrest.' Hang up and call 112 or visit your local police station."
  },
  {
    title: "Bank KYC Scams",
    description: "Urgent SMS or WhatsApp messages warn your bank account or SIM will be blocked today unless you click a link to update KYC.",
    tip: "Never update KYC via links in SMS. Open your bank's official app directly."
  },
  {
    title: "Fake Job Offers",
    description: "Promises of Rs 5,000/day for liking videos or part-time work from home, followed by demands for a registration or deposit fee.",
    tip: "Genuine employers never charge a registration fee or recruit solely via Telegram tasks."
  },
  {
    title: "Courier Scams",
    description: "Calls or messages claim a parcel in your name was detained by customs with illegal items or unpaid fees.",
    tip: "Check tracking numbers only on the official courier website you type yourself."
  },
  {
    title: "Investment Scams",
    description: "WhatsApp or Telegram groups promise guaranteed daily profits on stocks or crypto using fake trading dashboards.",
    tip: "Guaranteed high returns are a classic red flag. Verify SEBI registration independently."
  },
  {
    title: "Family Impersonation Scams",
    description: "Someone messages from an unknown number claiming to be a relative in an emergency needing urgent UPI transfer.",
    tip: "Call your family member's saved number directly and ask a personal question."
  }
];
