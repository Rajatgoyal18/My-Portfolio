// Work numbers, ticket tags and credentials shown on the site.
// Update these by hand when they change. Counts are as of 2026-12.

// Rounded figures shown on the site, each with a "+" (exact counts are in WORK below)
export const SHOWN = {
  tickets: 225, // hero tile, About card, Experience copy
  problems: 600, // across LeetCode, Codeforces and other sites
  projects: 5,
}

// Work overview row under About
export const FIGURES = [
  ['40+', 'Change requests', 'delivered in a live client system'],
  ['115+', 'Incidents', 'resolved in production'],
  ['110+', 'RITMs', 'resolved'],
  ['9', 'Months', 'of steady production work'],
]

export const WORK = {
  total: 227, // tickets delivered (incidents + service requests)
  per_type: {
    incident: { label: 'Incidents', count: 117 },
    ritm: { label: 'RITMs', count: 110 },
  },
  months_active: 9,
  first_month: '2026-04',
  last_month: '2026-12',
  // Tags on those tickets and how many tickets carry each one
  tags: [
    ['SQL', 69],
    ['Data Extraction', 52],
    ['Data Analysis', 44],
    ['Oracle Siebel', 38],
    ['Excel', 34],
    ['Root Cause Analysis', 28],
    ['Documentation', 26],
    ['CRM Support', 25],
    ['Troubleshooting', 19],
    ['Data Fixes', 18],
    ['Data Quality', 16],
    ['Log Analysis', 14],
    ['Integration / Middleware', 14],
    ['User Access Management', 13],
    ['Jira', 12],
    ['Data Validation', 10],
    ['Bulk Data Operations', 9],
    ['Incident Management', 9],
    ['Triage', 9],
    ['Workflow Analysis', 8],
    ['Requirement Analysis', 6],
    ['Issue Replication', 6],
    ['Stakeholder Communication', 5],
    ['CTI / Contact Center', 4],
    ['Configuration', 4],
    ['Email Systems', 4],
    ['User Management', 4],
    ['Functional Analysis', 4],
    ['Verification', 3],
    ['Performance Troubleshooting', 3],
    ['Data Sync', 3],
    ['Business Rules Analysis', 3],
    ['Access Troubleshooting', 3],
    ['User Support', 3],
    ['Configuration Analysis', 3],
    ['Impact Analysis', 3],
    ['Major Incident Support', 2],
    ['Escalation Management', 2],
    ['Integration Analysis', 2],
    ['Code Analysis', 2],
    ['Reporting', 2],
    ['Monitoring', 2],
    ['Integration Testing', 2],
    ['Payload Analysis', 2],
    ['Query Analysis', 2],
    ['User Training', 1],
    ['Debugging', 1],
    ['Data Cleaning', 1],
    ['Security', 1],
    ['Deployment', 1],
    ['Release Management', 1],
    ['Vendor Coordination', 1],
    ['GDPR / Data Privacy', 1],
    ['Script Debugging', 1],
    ['Safe Production Changes', 1],
    ['Data Flow Analysis', 1],
    ['Network Troubleshooting', 1],
    ['Localization', 1],
    ['User Enablement', 1],
    ['Postman', 1],
    ['REST APIs', 1],
    ['Change Management', 1],
    ['Vendor Escalation', 1],
    ['Complex Joins', 1],
    ['Testing', 1],
    ['Workflow Debugging', 1],
    ['Process Guidance', 1],
    ['Change Approval', 1],
    ['Reporting Automation', 1],
    ['Scheduling', 1],
    ['Performance', 1],
    ['Data Modelling', 1],
    ['Risk Assessment', 1],
    ['Data Deduplication', 1],
    ['Data Archiving', 1],
  ],
}

// Ticket tags that are tools, mapped to the skill they count towards in the
// "Most used" list. Keys are lower case. Every other tag is a practice
// (Root Cause Analysis, Data Extraction…) and shows under "From the ticket log".
export const TOOL_TAGS = {
  sql: 'SQL',
  'complex joins': 'SQL',
  'query analysis': 'SQL',
  'oracle siebel': 'Oracle Siebel CRM',
  excel: 'Excel',
  jira: 'JIRA & ServiceNow',
  servicenow: 'JIRA & ServiceNow',
  postman: 'Postman',
  'rest apis': 'REST APIs',
}

export const CREDENTIALS = {
  certifications: [
    { title: 'Oracle Siebel CRM Certified Foundations Associate', issuer: 'Oracle University', issued: 'Aug 2026', note: 'Credential ID 330633991OSCRMCFA', verify_url: 'https://catalog-education.oracle.com/ords/certview/sharebadge?id=0FE814A791CEE895C65CC46DF181835DDB363BF6C0D95AD49717929CC51B8D4B' },
    { title: 'Diploma in Programming', issuer: 'IIT Madras · BS Degree', issued: 'Sep 2026', note: 'Credit requirements completed, May 2026 term', verify_url: null },
    { title: 'AWS Academy Graduate: Cloud Operations', issuer: 'AWS Academy', issued: 'Dec 2025', note: '40 hours', verify_url: 'https://www.credly.com/go/Y3jpcHox' },
    { title: 'AWS Academy Graduate: Cloud Security Foundations', issuer: 'AWS Academy', issued: 'Dec 2025', note: '20 hours', verify_url: 'https://www.credly.com/go/2BbbCaib' },
    { title: 'SQL (Intermediate)', issuer: 'HackerRank', issued: 'Jul 2025', note: 'Skill certification test', verify_url: 'https://www.hackerrank.com/certificates/169b7890b7ca' },
    { title: 'SQL (Basic)', issuer: 'HackerRank', issued: null, note: 'Skill certification test', verify_url: null },
    { title: 'Python', issuer: 'HackerRank', issued: null, note: 'Skill certification test', verify_url: null },
    { title: 'Automation Developer Associate Training', issuer: 'UiPath', issued: 'Mar 2025', note: 'Learning plan v2023.10', verify_url: null },
    { title: 'Claude 101', issuer: 'Anthropic', issued: null, note: null, verify_url: null },
    { title: 'Foundational Level in Programming & Data Science', issuer: 'IIT Madras', issued: 'May 2024', note: 'BS degree milestone', verify_url: null },
    { title: 'Python Summer Course, rated excellent', issuer: 'Grazitti Interactive · SkillStone', issued: 'Jun 2024', note: '29 May – 27 Jun 2024', verify_url: null },
    { title: 'Fundamental Analysis Bootcamp', issuer: 'Finance & Economics Club, IIT Guwahati', issued: 'Jul 2023', note: '10 days', verify_url: null },
    { title: 'AWS Academy Graduate: Cloud Foundations', issuer: 'AWS Academy', issued: 'Apr 2023', note: '20 hours', verify_url: 'https://www.credly.com/go/pS5NkEPr' },
  ],
  // Newest first. issued can be "Mon YYYY" or just "YYYY".
  activities: [
    { title: 'Anchor, National Science Day 2025', issuer: 'Chandigarh Group of Colleges', issued: 'Feb 2025', note: 'Hosted the science day events', verify_url: null },
    { title: 'Coordinated the Internal Smart India Hackathon 2024', issuer: 'Chandigarh Group of Colleges', issued: 'Sep 2024', note: 'Appreciated for leadership in organising and running the event', verify_url: null },
    { title: 'Coordinator, Parivartan 2024', issuer: 'Chandigarh Group of Colleges, Landran', issued: '2024', note: 'Coordinated one of the college\x27s major events', verify_url: null },
    { title: 'Event Director, Zest O Fiesta 2024', issuer: 'Chandigarh Group of Colleges, Landran', issued: '2024', note: 'Led the college fest as event director', verify_url: null },
    { title: 'Coordinated the Internal Smart India Hackathon 2023', issuer: 'Chandigarh Engineering College', issued: '2023', note: 'Appreciated for exceptional contribution', verify_url: null },
    { title: 'Anchor, Teej festival', issuer: 'Chandigarh Group of Colleges, Landran', issued: '2023', note: 'Hosted the celebration for an audience of 1,000+', verify_url: null },
    { title: 'Coordinator, National Science Day 2023', issuer: 'Chandigarh Group of Colleges', issued: 'Feb 2023', note: 'Coordinated the science day events', verify_url: null },
    { title: 'Anchor, Parivartan 2022', issuer: 'Chandigarh Group of Colleges, Landran', issued: '2022', note: 'Hosted a major college event for an audience of 10,000+', verify_url: null },
  ],
}
