/* ==========================================================================
   MTA ERP — AEPS & Multi-Tenant Enterprise Data Store
   Derived from Repository Flowcharts & ERD:
   - Employee Hierarchy & RBAC Flowchart
   - Dashboard Content & Data Interactions Flowchart
   - Inventory + POS Flow & Inventory Module Data Flow
   - Field Operations, Machine Deployment, Maintenance & Marketing Workflows
   - ERD Entities: Tenant, Merchant, Device, Hardware, Payment, Transaction,
     FraudDetectionLog, KYC, Ticket, Incentive, Commission, ComplianceRecord
   ========================================================================== */
(function (global) {
  "use strict";

  var MODULES = [
    { id: "overview", label: "Overview", icon: "home", desc: "Bento command overview, stats & alerts" },
    { id: "aeps", label: "Biometric Pay", icon: "fingerprint", desc: "Aadhaar AEPS cash out, balance & mini statement" },
    { id: "payments", label: "Payments & Billing", icon: "wallet", desc: "UPI, Offline, Credit, POS Bills & Daybook" },
    { id: "inventory", label: "Inventory & POS", icon: "boxes", desc: "Stock levels, Add Stock modal, alerts & movement" },
    { id: "fieldops", label: "Field Ops & KYC", icon: "map", desc: "Leads, Shopkeeper visits, KYC & Machine deployment" },
    { id: "support", label: "Support & Repairs", icon: "wrench", desc: "Service tickets, escalation & hardware status" },
    { id: "reports", label: "Reports & Security", icon: "shield", desc: "Analytics, Fraud logs, Audit & RBAC matrix" },
    { id: "profile", label: "Profile & User Data", icon: "user", desc: "Logged-in user credentials, devices & commissions" }
  ];

  var ROLES = [
    {
      id: "super_admin",
      title: "Super Admin (CEO)",
      short: "Super Admin",
      name: "Atharva Urkude",
      email: "a.urkude@mtaerp.in",
      passcode: "1234",
      userId: "USR-1001",
      initials: "AU",
      tenant: "MTA Central HQ",
      region: "Pan-India (All Zones)",
      kycStatus: "Verified (Tier-1)",
      commissionRate: "1.25% Override",
      walletBalance: 4825900,
      assignedDevices: ["DEV-MFS-901", "DEV-POS-440"],
      permissions: ["Full System Access", "Multi-Tenant Admin", "AEPS Switch Config", "Fraud Override", "RBAC Control", "All Reports"],
      modules: ["overview", "aeps", "payments", "inventory", "fieldops", "support", "reports", "profile"]
    },
    {
      id: "admin",
      title: "Admin",
      short: "Admin",
      name: "Rohan Deshmukh",
      email: "rohan.admin@mtaerp.in",
      passcode: "1234",
      userId: "USR-1012",
      initials: "RD",
      tenant: "Maharashtra West Tenant",
      region: "Mumbai & Pune Cluster",
      kycStatus: "Verified",
      commissionRate: "0.85% Admin Pool",
      walletBalance: 1640200,
      assignedDevices: ["DEV-POS-441"],
      permissions: ["User & Role Mgmt", "AEPS Monitoring", "Approve Escalations", "System Config", "View Reports"],
      modules: ["overview", "aeps", "payments", "inventory", "fieldops", "support", "reports", "profile"]
    },
    {
      id: "state_manager",
      title: "State / District Manager",
      short: "State Manager",
      name: "Priya Kulkarni",
      email: "priya.sm@mtaerp.in",
      passcode: "1234",
      userId: "USR-2045",
      initials: "PK",
      tenant: "Maharashtra State Ops",
      region: "36 Districts • 142 Zones",
      kycStatus: "Verified",
      commissionRate: "0.60% State Override",
      walletBalance: 892450,
      assignedDevices: ["DEV-TAB-118"],
      permissions: ["Manage Districts & Cities", "Approve Field Requests", "View Team Reports", "Escalation Resolution"],
      modules: ["overview", "aeps", "payments", "fieldops", "support", "reports", "profile"]
    },
    {
      id: "merchant",
      title: "Merchant / AEPS Agent",
      short: "Merchant User",
      name: "Vikram Kirana & AEPS",
      email: "vikram.shop@mtaerp.in",
      passcode: "1234",
      userId: "MRC-5508",
      initials: "VK",
      tenant: "Nagpur Retail Hub",
      region: "Zone 4 • Wardha Road",
      kycStatus: "Verified (eKYC + Shop)",
      commissionRate: "0.45% + ₹12/txn",
      walletBalance: 148750,
      assignedDevices: ["MFS100-SN88412", "POS-AX90-204"],
      permissions: ["AEPS Transactions", "POS Billing", "UPI & Offline Pay", "Inventory Mgmt", "Raise Support Ticket"],
      modules: ["overview", "aeps", "payments", "inventory", "support", "profile"]
    },
    {
      id: "field_agent",
      title: "Ground Staff / Field Ops",
      short: "Field Agent",
      name: "Suresh Patil",
      email: "suresh.field@mtaerp.in",
      passcode: "1234",
      userId: "FLD-3190",
      initials: "SP",
      tenant: "Vidarbha Field Unit",
      region: "Nagpur East & Amravati",
      kycStatus: "Verified",
      commissionRate: "₹350 / Onboarding",
      walletBalance: 42300,
      assignedDevices: ["MFS100-DEMO-09"],
      permissions: ["Visit Shopkeepers", "Capture Shop KYC", "Install POS Machine", "Shopkeeper Training", "Troubleshoot"],
      modules: ["overview", "fieldops", "inventory", "support", "profile"]
    },
    {
      id: "marketing",
      title: "Marketing Team",
      short: "Marketing",
      name: "Neha Sharma",
      email: "neha.mkt@mtaerp.in",
      passcode: "1234",
      userId: "MKT-4021",
      initials: "NS",
      tenant: "Growth & Onboarding",
      region: "West & Central India",
      kycStatus: "Verified",
      commissionRate: "Incentive Milestone Tier B",
      walletBalance: 68900,
      assignedDevices: ["DEMO-KIT-14"],
      permissions: ["Create & Track Leads", "Schedule Machine Demos", "Upload Lead KYC", "Earn Incentives"],
      modules: ["overview", "fieldops", "reports", "profile"]
    },
    {
      id: "maintenance",
      title: "Maintenance / Support",
      short: "Maintenance",
      name: "Karan Verma",
      email: "karan.tech@mtaerp.in",
      passcode: "1234",
      userId: "TEC-7084",
      initials: "KV",
      tenant: "Hardware & BPO Support",
      region: "Service Desk Cluster 2",
      kycStatus: "Verified",
      commissionRate: "SLA Bonus Eligible",
      walletBalance: 35600,
      assignedDevices: ["DIAG-KIT-07"],
      permissions: ["Handle Service Tickets", "Log Machine Repairs", "Order Parts", "Escalate Complex Issues"],
      modules: ["overview", "support", "inventory", "reports", "profile"]
    },
    {
      id: "hr",
      title: "HR Team",
      short: "HR Team",
      name: "Ananya Joshi",
      email: "ananya.hr@mtaerp.in",
      passcode: "1234",
      userId: "HR-2009",
      initials: "AJ",
      tenant: "People & Payroll Ops",
      region: "Corporate HQ",
      kycStatus: "Verified",
      commissionRate: "Fixed + Audit Bonus",
      walletBalance: 120000,
      assignedDevices: ["CORP-ID-209"],
      permissions: ["Employee Onboarding", "Payroll & Incentives", "Attendance & Performance Reports"],
      modules: ["overview", "reports", "profile"]
    }
  ];

  var BANKS = [
    "State Bank of India (SBI)",
    "HDFC Bank",
    "ICICI Bank",
    "Punjab National Bank (PNB)",
    "Axis Bank",
    "Bank of Baroda (BOB)",
    "Union Bank of India",
    "Kotak Mahindra Bank"
  ];

  var INITIAL_AEPS_TXNS = [
    { id: "AEPS-98412", aadhaarMasked: "XXXX-XXXX-4821", customer: "Rameshwar Tiwari", bank: "State Bank of India (SBI)", type: "Cash Withdrawal", amount: 5000, rrn: "635814902112", status: "Success", device: "MFS100-SN88412", fraudScore: 0.04, time: "14:38 IST" },
    { id: "AEPS-98411", aadhaarMasked: "XXXX-XXXX-9104", customer: "Sunita Devi", bank: "Punjab National Bank (PNB)", type: "Balance Enquiry", amount: 0, rrn: "635814901980", status: "Success", device: "MFS100-SN88412", fraudScore: 0.02, time: "14:26 IST" },
    { id: "AEPS-98410", aadhaarMasked: "XXXX-XXXX-3379", customer: "Mahesh Gawande", bank: "Bank of Baroda (BOB)", type: "Aadhaar Pay", amount: 8500, rrn: "635814901441", status: "Success", device: "POS-AX90-204", fraudScore: 0.11, time: "14:11 IST" },
    { id: "AEPS-98409", aadhaarMasked: "XXXX-XXXX-7752", customer: "Kavita Bhosale", bank: "HDFC Bank", type: "Mini Statement", amount: 0, rrn: "635814900890", status: "Success", device: "MFS100-SN88412", fraudScore: 0.03, time: "13:54 IST" },
    { id: "AEPS-98408", aadhaarMasked: "XXXX-XXXX-1920", customer: "Imran Sheikh", bank: "ICICI Bank", type: "Cash Withdrawal", amount: 10000, rrn: "635814900315", status: "Flagged", device: "POS-AX90-204", fraudScore: 0.78, time: "13:32 IST" },
    { id: "AEPS-98407", aadhaarMasked: "XXXX-XXXX-6643", customer: "Deepak Chavan", bank: "Axis Bank", type: "Cash Withdrawal", amount: 2500, rrn: "635814899710", status: "Success", device: "MFS100-SN88412", fraudScore: 0.05, time: "12:58 IST" }
  ];

  var INITIAL_BILLS_AND_PAYMENTS = [
    { billId: "BILL-4410", customer: "Vikram Kirana Store", channel: "Switch Ledger", amount: 8500, status: "Settled", date: "2026-12-23", items: "Aadhaar Pay Settlement + Fee", utr: "635814902501", vpa: "settlement@mtaerp", eta: "T+0 Instant" },
    { billId: "BILL-4409", customer: "Sai Medicals", channel: "UPI Payment", amount: 3420, status: "Settled", date: "2026-12-23", items: "POS Thermal Rolls (x20), Cables", utr: "435912884019", vpa: "saimedicals@okaxis", eta: "Instant (< 2s)" },
    { billId: "BILL-4408", customer: "Om Supermart", channel: "Offline Payment", amount: 14900, status: "Pending Verify", date: "2026-12-23", items: "Android POS AX90 Terminal", utr: "NEFT-8829104", vpa: "Bank IMPS / NEFT", eta: "Pending UTR" },
    { billId: "BILL-4407", customer: "Ganesh Agro", channel: "Credit Ledger", amount: 6200, status: "Credit Due", date: "2026-12-22", items: "Biometric Scanner MFS100 (x2)", utr: "CRD-14D-009", vpa: "14-Day Credit Line", eta: "Due Jan 05" },
    { billId: "BILL-4406", customer: "Shree Electronics", channel: "Cash Payment", amount: 1850, status: "Refunded", date: "2026-12-22", items: "OTG Adapter Bundle", utr: "CSH-77412", vpa: "Counter Cash Desk", eta: "Reversed" }
  ];

  var INITIAL_INVENTORY = [
    { id: "PRD-101", name: "Mantra MFS100 Biometric Scanner", category: "Biometric", qty: 42, sold: 128, threshold: 15, price: 2450, expiry: "2028-06-30" },
    { id: "PRD-102", name: "Android Smart POS Terminal AX90", category: "POS Hardware", qty: 9, sold: 64, threshold: 12, price: 14900, expiry: "2029-01-15" },
    { id: "PRD-103", name: "58mm Thermal Receipt Rolls (Pack 10)", category: "Consumables", qty: 185, sold: 410, threshold: 40, price: 320, expiry: "2027-02-10" },
    { id: "PRD-104", name: "Morpho Safran MSO 1300 E3 RD", category: "Biometric", qty: 6, sold: 89, threshold: 10, price: 3100, expiry: "2028-09-20" },
    { id: "PRD-105", name: "Micro-ATM Bluetooth PIN Pad", category: "POS Hardware", qty: 24, sold: 52, threshold: 8, price: 3800, expiry: "2028-11-01" },
    { id: "PRD-106", name: "RD Service 1-Year License Key", category: "Licenses", qty: 11, sold: 205, threshold: 20, price: 450, expiry: "2027-01-05" },
    { id: "PRD-107", name: "NFC & Aadhaar Smart Card Reader", category: "Biometric", qty: 31, sold: 44, threshold: 10, price: 1950, expiry: "2028-04-12" },
    { id: "PRD-108", name: "USB-C OTG Shielded Cable", category: "Accessories", qty: 76, sold: 190, threshold: 25, price: 180, expiry: "2030-01-01" }
  ];

  var INITIAL_KYC_QUEUE = [
    { id: "KYC-881", merchant: "Balaji General Stores", owner: "Sandeep Kale", docType: "Aadhaar + PAN + Shop Act", stage: "KYC Verification", status: "Pending", agent: "Suresh Patil", district: "Nagpur" },
    { id: "KYC-880", merchant: "Narmada Pharmacy", owner: "Meena Verma", docType: "Aadhaar + GST + Drug Lic", stage: "Assign Machine", status: "Verified", agent: "Neha Sharma", district: "Pune" },
    { id: "KYC-879", merchant: "Kisan Seva Kendra", owner: "Harish More", docType: "Aadhaar + Bank Passbook", stage: "On-site Installation", status: "Needs Docs", agent: "Suresh Patil", district: "Amravati" },
    { id: "KYC-878", merchant: "Metro Mobile Point", owner: "Arjun Nair", docType: "Aadhaar + PAN", stage: "Go Live", status: "Verified", agent: "Priya Kulkarni", district: "Mumbai" }
  ];

  var INITIAL_FIELD_LOGS = [
    { id: "FLD-504", activity: "Install POS Machine", shop: "Narmada Pharmacy", agent: "Suresh Patil", outcome: "Customer Sign-off Done", time: "Today 13:15" },
    { id: "FLD-503", activity: "Visit Shopkeepers", shop: "Balaji General Stores", agent: "Suresh Patil", outcome: "Lead Created & Demo Scheduled", time: "Today 11:40" },
    { id: "FLD-502", activity: "Conduct Shopkeeper Training", shop: "Vikram Kirana & AEPS", agent: "Suresh Patil", outcome: "AEPS Mini Statement & Cash Out Trained", time: "Yesterday" },
    { id: "FLD-501", activity: "Capture Shopkeeper KYC", shop: "Kisan Seva Kendra", agent: "Neha Sharma", outcome: "Pending Clear PAN Scan", time: "Yesterday" }
  ];

  var INITIAL_TICKETS = [
    { id: "TKT-309", subject: "MFS100 RD Service Token Timeout (Error 730)", merchant: "Vikram Kirana & AEPS", priority: "High", assignedTo: "Karan Verma", escalation: "Zone Leader", status: "In Progress", updated: "14:20 IST" },
    { id: "TKT-308", subject: "POS AX90 Thermal Printer Paper Jam", merchant: "Om Supermart", priority: "Medium", assignedTo: "Karan Verma", escalation: "None", status: "Open", updated: "12:45 IST" },
    { id: "TKT-307", subject: "AEPS Settlement Reconciliation Delay", merchant: "Ganesh Agro", priority: "High", assignedTo: "Rohan Deshmukh", escalation: "District Manager", status: "Escalated", updated: "11:10 IST" },
    { id: "TKT-306", subject: "Bluetooth PIN Pad Pairing Reset", merchant: "Metro Mobile Point", priority: "Low", assignedTo: "Karan Verma", escalation: "None", status: "Closed", updated: "Yesterday" }
  ];

  var INITIAL_FRAUD_LOGS = [
    { id: "FRD-902", txnId: "AEPS-98408", score: 0.78, rule: "Velocity > 3txns/10m + Geo Hop", action: "Held for OTP/Manager Review", time: "13:32 IST" },
    { id: "FRD-901", txnId: "AEPS-98395", score: 0.64, rule: "Biometric Liveness Confidence 68%", action: "Re-scan Prompted", time: "10:15 IST" },
    { id: "FRD-900", txnId: "AEPS-98380", score: 0.12, rule: "Routine Threshold Check", action: "Auto-Cleared", time: "09:42 IST" }
  ];

  var INITIAL_NOTIFICATIONS = [
    { id: "NTF-1", title: "Low Stock Alert", msg: "Morpho MSO 1300 E3 qty (6) is below threshold (10).", level: "warn", time: "8m ago" },
    { id: "NTF-2", title: "Fraud Shield Triggered", msg: "AEPS-98408 flagged (score 0.78) for velocity check.", level: "danger", time: "1h ago" },
    { id: "NTF-3", title: "Licence Expiry Warning", msg: "RD Service 1-Year License Key batch nears expiry.", level: "warn", time: "2h ago" },
    { id: "NTF-4", title: "KYC Approval Ready", msg: "Balaji General Stores documents uploaded by Field Ops.", level: "info", time: "3h ago" }
  ];

  var INITIAL_LOCATIONS = [
    { id: "LOC-1", name: "Atharva Urkude", label: "Nagpur HQ • Wardha Road", lat: 21.1458, lng: 79.0882, updated: "Active now" },
    { id: "LOC-2", name: "Vikram Kirana & AEPS", label: "Sitabuldi Retail Hub, Nagpur", lat: 21.1466, lng: 79.0815, updated: "12m ago" },
    { id: "LOC-3", name: "Priya Kulkarni", label: "Pune Cluster Office", lat: 18.5204, lng: 73.8567, updated: "38m ago" }
  ];

  var CITY_COORDS = {
    "nagpur": { lat: 21.1458, lng: 79.0882, label: "Nagpur, Maharashtra" },
    "mumbai": { lat: 19.0760, lng: 72.8777, label: "Mumbai, Maharashtra" },
    "pune": { lat: 18.5204, lng: 73.8567, label: "Pune, Maharashtra" },
    "delhi": { lat: 28.6139, lng: 77.2090, label: "New Delhi, India" },
    "new delhi": { lat: 28.6139, lng: 77.2090, label: "New Delhi, India" },
    "bengaluru": { lat: 12.9716, lng: 77.5946, label: "Bengaluru, Karnataka" },
    "bangalore": { lat: 12.9716, lng: 77.5946, label: "Bengaluru, Karnataka" },
    "hyderabad": { lat: 17.3850, lng: 78.4867, label: "Hyderabad, Telangana" },
    "amravati": { lat: 20.9374, lng: 77.7796, label: "Amravati, Maharashtra" },
    "wardha": { lat: 20.7453, lng: 78.6022, label: "Wardha, Maharashtra" },
    "nashik": { lat: 19.9975, lng: 73.7898, label: "Nashik, Maharashtra" },
    "aurangabad": { lat: 19.8762, lng: 75.3433, label: "Chhatrapati Sambhajinagar" },
    "kolkata": { lat: 22.5726, lng: 88.3639, label: "Kolkata, West Bengal" },
    "chennai": { lat: 13.0827, lng: 80.2707, label: "Chennai, Tamil Nadu" },
    "jaipur": { lat: 26.9124, lng: 75.7873, label: "Jaipur, Rajasthan" },
    "ahmedabad": { lat: 23.0225, lng: 72.5714, label: "Ahmedabad, Gujarat" }
  };

  global.MTAData = {
    MODULES: MODULES,
    ROLES: ROLES,
    BANKS: BANKS,
    CITY_COORDS: CITY_COORDS,
    cloneInitialState: function () {
      return {
        aepsTxns: JSON.parse(JSON.stringify(INITIAL_AEPS_TXNS)),
        bills: JSON.parse(JSON.stringify(INITIAL_BILLS_AND_PAYMENTS)),
        inventory: JSON.parse(JSON.stringify(INITIAL_INVENTORY)),
        kycQueue: JSON.parse(JSON.stringify(INITIAL_KYC_QUEUE)),
        fieldLogs: JSON.parse(JSON.stringify(INITIAL_FIELD_LOGS)),
        tickets: JSON.parse(JSON.stringify(INITIAL_TICKETS)),
        fraudLogs: JSON.parse(JSON.stringify(INITIAL_FRAUD_LOGS)),
        notifications: JSON.parse(JSON.stringify(INITIAL_NOTIFICATIONS)),
        locations: JSON.parse(JSON.stringify(INITIAL_LOCATIONS))
      };
    }
  };
})(window);
