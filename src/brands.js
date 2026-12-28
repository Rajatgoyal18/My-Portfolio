// Logos and brand marks, all self-hosted in public/logos.
//
// ORGS: full-colour logos for companies, colleges and certificate issuers.
//   They always sit on a white chip, so they read the same on every palette.
// GLYPHS: one-colour marks for tech and platforms. They take the text colour
//   and switch to the brand colour on hover. si/ = Simple Icons (CC0),
//   glyph/ = drawn for this site.

const L = '/logos/'

export const ORGS = {
  cubastion: { name: 'Cubastion Consulting', src: `${L}cubastion.png` },
  grazitti: { name: 'Grazitti Interactive', src: `${L}grazitti.svg` },
  iitm: { name: 'IIT Madras', src: `${L}iitm.svg` },
  cec: { name: 'Chandigarh Engineering College', src: `${L}cec.png` },
  cgc: { name: 'Chandigarh Group of Colleges', src: `${L}cgc.png` },
  iitg: { name: 'IIT Guwahati', src: `${L}iitg.svg` },
  aws: { name: 'AWS', src: `${L}aws.svg`, pad: 'wide' },
  hackerrank: { name: 'HackerRank', glyph: 'hackerrank' },
  uipath: { name: 'UiPath', glyph: 'uipath' },
  anthropic: { name: 'Anthropic', glyph: 'anthropic' },
  oracle: { name: 'Oracle', glyph: 'oracle' },
}

export const GLYPHS = {
  python: ['si/python', '#3776AB'],
  flask: ['si/flask', 'var(--strong)'],
  javascript: ['si/javascript', '#E8C700'],
  react: ['si/react', '#149ECA'],
  vue: ['si/vuedotjs', '#42B883'],
  vite: ['si/vite', '#646CFF'],
  redis: ['si/redis', '#FF4438'],
  celery: ['si/celery', '#37814A'],
  mysql: ['si/mysql', '#4479A1'],
  sqlite: ['si/sqlite', '#0F80CC'],
  postgresql: ['si/postgresql', '#4169E1'],
  pandas: ['si/pandas', '#6A5ACD'],
  numpy: ['si/numpy', '#4DABCF'],
  scikitlearn: ['si/scikitlearn', '#F7931E'],
  cplusplus: ['si/cplusplus', '#00599C'],
  jira: ['si/jira', '#0052CC'],
  postman: ['si/postman', '#FF6C37'],
  git: ['si/git', '#F05032'],
  github: ['si/github', 'var(--strong)'],
  html5: ['si/html5', '#E34F26'],
  jupyter: ['si/jupyter', '#F37626'],
  leetcode: ['si/leetcode', '#FFA116'],
  codeforces: ['si/codeforces', '#1F8ACB'],
  hackerrank: ['si/hackerrank', '#00B85C'],
  uipath: ['si/uipath', '#FA4616'],
  anthropic: ['si/anthropic', '#D97757'],
  linkedin: ['glyph/linkedin', '#0A66C2'],
  sql: ['glyph/sql', '#336791'],
  rest: ['glyph/rest', '#7C5CFF'],
  oracle: ['glyph/oracle', '#F80000'],
  powerbi: ['glyph/powerbi', '#E8B400'],
  excel: ['glyph/excel', '#217346'],
}

// Pick an organisation logo from free text such as an issuer line.
// Order matters: the more specific names come first.
const ORG_MATCH = [
  [/iit madras/i, 'iitm'],
  [/iit guwahati/i, 'iitg'],
  [/grazitti/i, 'grazitti'],
  [/cubastion/i, 'cubastion'],
  [/chandigarh engineering/i, 'cec'],
  [/chandigarh group|cgc/i, 'cgc'],
  [/aws/i, 'aws'],
  [/hackerrank/i, 'hackerrank'],
  [/uipath/i, 'uipath'],
  [/anthropic/i, 'anthropic'],
  [/oracle/i, 'oracle'],
]
export const orgFor = (text = '') => ORG_MATCH.find(([re]) => re.test(text))?.[1]

// Pick a glyph from a skill or stack name ("Vue 3 / React", "Redis & Celery"...).
const GLYPH_MATCH = [
  [/^vue/i, 'vue'], [/react/i, 'react'], [/python/i, 'python'], [/flask/i, 'flask'],
  [/javascript/i, 'javascript'], [/redis/i, 'redis'], [/celery/i, 'celery'],
  [/mysql/i, 'mysql'], [/sqlite|sqlalchemy/i, 'sqlite'], [/^sql$/i, 'sql'],
  [/pandas/i, 'pandas'], [/numpy/i, 'numpy'], [/scikit/i, 'scikitlearn'],
  [/c\+\+/i, 'cplusplus'], [/jira/i, 'jira'], [/postman/i, 'postman'], [/rest api/i, 'rest'],
  [/oracle/i, 'oracle'], [/power bi/i, 'powerbi'], [/excel/i, 'excel'], [/vite/i, 'vite'],
  [/^git\b/i, 'git'], [/html/i, 'html5'], [/jupyter/i, 'jupyter'],
]
export const glyphFor = (text = '') => GLYPH_MATCH.find(([re]) => re.test(text))?.[1]
