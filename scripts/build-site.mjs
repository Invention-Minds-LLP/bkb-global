// Builds one of the two websites into dist/site for Netlify.
// Each Netlify site sets SITE in its environment: "school" (bkgglobalschool.com) or "pu" (bkgpucollege.com).
// SCHOOL_URL and PU_URL (optional, on both Netlify sites) set where the campus switch links to:
// the test addresses while testing, the real domains at launch. Without them, the real domains are used.
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';

const PROJECTS = { school: 'bkb-global', pu: 'pu-college' };
const site = (process.env.SITE || 'school').toLowerCase();
const project = PROJECTS[site];
if (!project) {
  console.error(`Unknown SITE "${site}". Use one of: ${Object.keys(PROJECTS).join(', ')}.`);
  process.exit(1);
}

const args = ['build', project, '--output-path', 'dist/site'];
for (const name of ['SCHOOL_URL', 'PU_URL']) {
  const value = (process.env[name] || '').trim();
  if (!value) continue;
  if (!/^https?:\/\/[a-z0-9.-]+(:\d+)?\/?$/i.test(value)) {
    console.error(`${name} must be a plain address such as https://bkg-school.netlify.app, got "${value}".`);
    process.exit(1);
  }
  args.push('--define', `${name}=${JSON.stringify(value)}`);
}

// Run the Angular CLI with node directly, so no shell can alter the quoted values.
const ng = createRequire(import.meta.url).resolve('@angular/cli/bin/ng.js');
console.log(`ng ${args.join(' ')}`);
execFileSync(process.execPath, [ng, ...args], { stdio: 'inherit' });
