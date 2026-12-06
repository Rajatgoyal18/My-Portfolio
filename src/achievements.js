import { useEffect, useState } from 'react'
import { LINKS } from './links'

// Live numbers from the Achievements site (GET /api/summary).
// Everything on the page has a static fallback, so if the site is down or
// VITE_ACHIEVEMENTS_URL is empty the portfolio still reads correctly.
export const FALLBACK = {
  total: 200,
  per_type: {},
  months_active: 0,
  skills: [],
}

// Achievements tags that are tools, mapped to the skill they count towards in
// the "Most used" list. Keys are lower case. Every other tag is a practice
// (Root Cause Analysis, Data Extraction…) and shows under "From the ticket log".
export const TOOL_TAGS = {
  sql: 'SQL',
  'complex joins': 'SQL',
  'query analysis': 'SQL',
  'oracle siebel': 'Oracle Siebel CRM',
  'oracle siebel crm': 'Oracle Siebel CRM',
  excel: 'Excel',
  jira: 'JIRA & ServiceNow',
  servicenow: 'JIRA & ServiceNow',
  postman: 'Postman',
  'rest apis': 'REST APIs',
  python: 'Python',
  javascript: 'JavaScript',
  'power bi': 'Power BI',
}

let request = null

function fetchSummary() {
  if (!LINKS.achievements) return Promise.resolve(null)
  if (!request) {
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), 6000)
    request = fetch(`${LINKS.achievements.replace(/\/$/, '')}/api/summary`, { signal: controller.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => (d && d.total ? d : null))
      .catch(() => null)
      .finally(() => clearTimeout(timer))
  }
  return request
}

/** The live summary, or null until (or unless) it arrives. */
export function useAchievements() {
  const [data, setData] = useState(null)
  useEffect(() => {
    let alive = true
    fetchSummary().then((d) => alive && setData(d))
    return () => { alive = false }
  }, [])
  return data
}

/** "227" from live data, "200+" from the fallback. */
export function ticketCount(data) {
  return data ? { n: data.total, suffix: '' } : { n: FALLBACK.total, suffix: '+' }
}

// Certifications and activities, edited in the Achievements admin (GET /api/credentials).
// The fallback mirrors that data so the section reads the same when the site is down.
export const FALLBACK_CREDENTIALS = {
  certifications: [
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
  activities: [
    { title: 'Coordinated the Internal Smart India Hackathon 2024', issuer: 'Chandigarh Group of Colleges', issued: 'Sep 2024', note: 'Appreciated for leadership in organising and running the event', verify_url: null },
    { title: 'GitHub Unleashed: event coordinator', issuer: 'Chandigarh Group of Colleges', issued: 'Sep 2023', note: 'Coordinated the event', verify_url: null },
    { title: 'Community appreciation', issuer: 'DevTown', issued: 'Sep 2023', note: 'Recognised for helping grow the developer community', verify_url: 'https://cert.devtown.in/verify/ZiwBal' },
    { title: 'Smart India Hackathon 2023, internal round', issuer: 'Chandigarh Engineering College', issued: null, note: 'Appreciated for exceptional contribution', verify_url: null },
    { title: 'National Science Day 2023: anchor & coordinator', issuer: 'Chandigarh Group of Colleges', issued: 'Feb 2023', note: 'Anchored the science day events', verify_url: null },
  ],
}

let credentialsRequest = null

/** Live credentials from Achievements, or the fallback. Never null. */
export function useCredentials() {
  const [data, setData] = useState(FALLBACK_CREDENTIALS)
  useEffect(() => {
    if (!LINKS.achievements) return
    let alive = true
    if (!credentialsRequest) {
      const controller = new AbortController()
      const timer = setTimeout(() => controller.abort(), 6000)
      credentialsRequest = fetch(`${LINKS.achievements.replace(/\/$/, '')}/api/credentials`, { signal: controller.signal })
        .then((r) => (r.ok ? r.json() : null))
        .then((d) => (d && Array.isArray(d.certifications) ? d : null))
        .catch(() => null)
        .finally(() => clearTimeout(timer))
    }
    credentialsRequest.then((d) => alive && d && setData(d))
    return () => { alive = false }
  }, [])
  return data
}
