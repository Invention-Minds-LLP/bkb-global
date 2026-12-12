// Builds one of the two websites into dist/site for Netlify.
// Each Netlify site sets SITE in its environment: "school" (bkgglobalschool.com) or "pu" (bkgpucollege.com).
import { execSync } from 'node:child_process';

const PROJECTS = { school: 'bkb-global', pu: 'pu-college' };
const site = (process.env.SITE || 'school').toLowerCase();
const project = PROJECTS[site];
if (!project) {
  console.error(`Unknown SITE "${site}". Use one of: ${Object.keys(PROJECTS).join(', ')}.`);
  process.exit(1);
}
console.log(`Building ${project} for SITE=${site}`);
execSync(`npx ng build ${project} --output-path dist/site`, { stdio: 'inherit' });
