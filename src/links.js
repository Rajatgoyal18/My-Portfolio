// Every outside link on the site lives here.
export const LINKS = {
  email: 'rajatg1578@gmail.com',
  linkedin: 'https://www.linkedin.com/in/rajat-goyal-90013024a/',
  github: 'https://github.com/Rajatgoyal18',
  codeforces: 'https://codeforces.com/profile/rajatg1578',
  leetcode: 'https://leetcode.com/u/Rajat_Goyal_/',
  resume: '/Resume-rajat.pdf',
  // The Achievements site (ticket-by-ticket record of the work).
  // Defaults to the deployed site; VITE_ACHIEVEMENTS_URL overrides it (e.g. http://127.0.0.1:5000).
  // Set it to an empty string to hide every Achievements button.
  achievements: import.meta.env.VITE_ACHIEVEMENTS_URL ?? 'https://achievements-self.vercel.app',
}
