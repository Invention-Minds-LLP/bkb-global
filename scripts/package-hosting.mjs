// Packages both websites for ordinary PHP / Apache hosting (cPanel and similar).
//
//   npm run package:hosting            builds all three sites
//   npm run package:hosting -- pu      builds one ("school", "pu" or "group")
//
// "group" is bkgedu.in, the BKG Group gateway page: a static page in projects/bkg-group, copied as it is.
//
// For each site it writes dist/hosting/<domain>/ (upload its contents into public_html) and
// dist/hosting/<domain>.zip (the same files, for the control panel's File Manager → Extract).
// Netlify-only files (_redirects, _headers) are turned into an Apache .htaccess file, and the
// forms get a PHP handler (hosting/api/form.php). See hosting/README.md.
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITES = {
  school: { project: 'bkb-global', siteFile: 'src/app/school-site.ts', posts: 'src/app/pages/blog/posts.ts', routes: 'src/app/app.routes.ts' },
  pu: {
    project: 'pu-college',
    siteFile: 'projects/pu-college/src/app/pu-site.ts',
    posts: 'projects/pu-college/src/app/pages/blog/posts.ts',
    routes: 'projects/pu-college/src/app/app.routes.ts',
  },
  group: { static: 'projects/bkg-group', origin: 'https://bkgedu.in', pages: ['', 'careers'], formsFrom: 'careers/index.html' },
};

const wanted = process.argv.slice(2).filter((a) => a in SITES);
const ids = wanted.length ? wanted : Object.keys(SITES);
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');
const ng = createRequire(import.meta.url).resolve('@angular/cli/bin/ng.js');
const warnings = [];

for (const id of ids) {
  const site = SITES[id];
  const origin = site.origin || (read(site.siteFile).match(/url:\s*'(https:\/\/[^']+)'/) || [])[1];
  if (!origin) throw new Error(`No url: 'https://…' found in ${site.siteFile}`);
  const domain = new URL(origin).hostname;
  const buildDir = path.join(root, 'dist/hosting-build', id);
  const out = path.join(root, 'dist/hosting', domain);

  fs.rmSync(out, { recursive: true, force: true });
  if (site.static) {
    console.log(`\n=== ${domain}: copying ${site.static}`);
    fs.cpSync(path.join(root, site.static), out, { recursive: true });
  } else {
    console.log(`\n=== ${domain}: building ${site.project}`);
    execFileSync(process.execPath, [ng, 'build', site.project, '--output-path', path.relative(root, buildDir)], { cwd: root, stdio: 'inherit' });
    fs.cpSync(path.join(buildDir, 'browser'), out, { recursive: true });
  }
  const redirects = fs.readFileSync(path.join(out, '_redirects'), 'utf8');
  const headers = fs.readFileSync(path.join(out, '_headers'), 'utf8');
  fs.rmSync(path.join(out, '_redirects'));
  fs.rmSync(path.join(out, '_headers'));

  fs.writeFileSync(path.join(out, '.htaccess'), htaccess(domain, redirects, headers, !site.static));
  const urls = site.static ? site.pages || [''] : sitemapUrls(site);
  const hasForms = !site.static || !!site.formsFrom;
  fs.writeFileSync(path.join(out, 'robots.txt'), `User-agent: *\nAllow: /\n${hasForms ? 'Disallow: /api/\n' : ''}\nSitemap: ${origin}/sitemap.xml\n`);
  fs.writeFileSync(path.join(out, 'sitemap.xml'), sitemap(origin, urls));

  if (!hasForms) {
    zipUp(out, domain);
    console.log(`=== ${domain}: ready in dist/hosting/${domain} (one page, no forms)`);
    continue;
  }

  // Form handler: the PHP file, the list of forms (from the hidden copies in index.html) and the settings.
  const api = path.join(out, 'api');
  fs.mkdirSync(api, { recursive: true });
  fs.copyFileSync(path.join(root, 'hosting/api/form.php'), path.join(api, 'form.php'));
  const forms = formsFromIndex(fs.readFileSync(path.join(out, site.formsFrom || 'index.html'), 'utf8'));
  fs.writeFileSync(path.join(api, 'forms.json'), JSON.stringify(forms, null, 2));
  fs.writeFileSync(
    path.join(api, '.htaccess'),
    '# Only form.php may be opened from the web; settings and the form list stay private.\n' +
      'Options -Indexes\n<FilesMatch "^(?!form\\.php$)">\n  Require all denied\n</FilesMatch>\n',
  );
  const config = path.join(root, `hosting/${id}.config.php`);
  if (fs.existsSync(config)) {
    fs.copyFileSync(config, path.join(api, 'config.php'));
  } else {
    warnings.push(
      `${domain}: hosting/${id}.config.php is missing, so the forms won't work yet. Copy hosting/api/config.sample.php to hosting/${id}.config.php, fill it in, and run this again (or upload it as api/config.php).`,
    );
  }

  zipUp(out, domain);

  console.log(`=== ${domain}: ready in dist/hosting/${domain} (${urls.length} pages in the sitemap, ${Object.keys(forms).length} forms)`);
}

if (warnings.length) console.log('\nTo do:\n- ' + warnings.join('\n- '));

/* ---------- helpers ---------- */

function zipUp(out, domain) {
  const zip = path.join(root, 'dist/hosting', `${domain}.zip`);
  fs.rmSync(zip, { force: true });
  try {
    // Windows' own tar.exe (bsdtar) writes zip files; Git's GNU tar can't.
    const tar = process.platform === 'win32' ? path.join(process.env.SystemRoot || 'C:\\Windows', 'System32', 'tar.exe') : 'zip';
    const args = process.platform === 'win32' ? ['-a', '-c', '-f', zip, ...fs.readdirSync(out)] : ['-r', '-q', zip, '.'];
    execFileSync(tar, args, { cwd: out });
  } catch {
    warnings.push(`${domain}: could not make the zip file; upload the folder dist/hosting/${domain} instead.`);
  }
}

function formsFromIndex(html) {
  // Attributes may come in any order; the hidden "form-name" and spam-trap fields aren't data.
  const forms = {};
  for (const m of html.matchAll(/<form\b([^>]*)>([\s\S]*?)<\/form>/g)) {
    const formName = (m[1].match(/\bname="([^"]+)"/) || [])[1];
    if (!formName) continue;
    const tags = [...m[2].matchAll(/<(?:input|textarea|select)\b[^>]*>/g)].map((x) => x[0]);
    const nameOf = (tag) => (tag.match(/\bname="([^"]+)"/) || [])[1];
    const file = nameOf(tags.find((tag) => /\btype="file"/.test(tag)) || '') || null;
    const names = tags.map(nameOf).filter((n) => n && n !== 'bot-field' && n !== 'form-name' && n !== file);
    forms[formName] = { fields: [...new Set(names)], file };
  }
  if (!Object.keys(forms).length) throw new Error('No forms found in the page');
  return forms;
}

function sitemapUrls(site) {
  const paths = [...read(site.routes).matchAll(/path:\s*'([^']*)'/g)].map((m) => m[1]).filter((p) => p !== '**' && !p.includes(':'));
  const slugs = fs.existsSync(path.join(root, site.posts)) ? [...read(site.posts).matchAll(/"slug":\s*"([^"]+)"/g)].map((m) => m[1]) : [];
  return [...new Set([...paths, ...slugs.map((s) => `blog/${s}`)])];
}

function sitemap(origin, urls) {
  const today = new Date().toISOString().slice(0, 10);
  const items = urls
    .map((p) => `  <url><loc>${origin}/${p ? `${p}/` : ''}</loc><lastmod>${today}</lastmod></url>`)
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${items}\n</urlset>\n`;
}

function htaccess(domain, redirects, headers, spa = true) {
  // Redirects: "/old  /new  301!" → RewriteRule. The final "/*  /index.html  200" is the fallback below.
  const rules = [];
  for (const line of redirects.split(/\r?\n/)) {
    const t = line.trim();
    if (!t || t.startsWith('#')) {
      if (t.startsWith('#')) rules.push(t);
      continue;
    }
    const [from, to, status] = t.split(/\s+/);
    if (from === '/*') continue;
    const code = parseInt(status, 10) || 301;
    const pattern = from.endsWith('/*')
      ? `^${escapeRe(from.slice(1, -2))}(/.*)?$`
      : `^${escapeRe(from.slice(1))}/?$`;
    rules.push(`RewriteRule ${pattern} ${to} [R=${code},L]`);
  }

  // Security headers: the "/*" block of _headers. HSTS without preload/includeSubDomains, so
  // subdomains (webmail, cpanel) that lack a certificate are not locked out.
  const block = (headers.split(/^\/\*\s*$/m)[1] || '').split(/^\S/m)[0];
  const security = block
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith('#'))
    .map((l) => {
      const i = l.indexOf(':');
      let [name, value] = [l.slice(0, i).trim(), l.slice(i + 1).trim()];
      if (name === 'Strict-Transport-Security') value = 'max-age=31536000';
      return `  Header always set ${name} "${value.replace(/"/g, '\\"')}"`;
    });

  return `# ${domain}: Apache settings, generated by scripts/package-hosting.mjs from the site's Netlify
# _redirects and _headers files. Edit those and run the script again, rather than editing this file.

Options -Indexes
DirectoryIndex index.html
AddDefaultCharset utf-8
AddType image/webp .webp
AddType font/woff2 .woff2
AddType application/manifest+json .webmanifest

<IfModule mod_rewrite.c>
  RewriteEngine On

  # Always the secure address without "www". (Needs the SSL certificate installed first.)
  RewriteCond %{HTTP_HOST} ^www\\.(.+)$ [NC]
  RewriteRule ^ https://%1%{REQUEST_URI} [R=301,L]
  RewriteCond %{HTTPS} !=on
  RewriteCond %{HTTP:X-Forwarded-Proto} !=https
  RewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [R=301,L]

  # Old WordPress system addresses: gone for good.
  RewriteRule ^(wp-admin|wp-includes|wp-content|wp-json|wp-login\\.php|xmlrpc\\.php|feed)(/.*)?$ - [G,L]

  # Old page addresses move permanently to their new pages.
${rules.map((r) => '  ' + r).join('\n')}

${
    spa
      ? `  # Single-page app: any address that isn't a real file is handled by Angular's router.
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule ^ index.html [L]`
      : `  # One-page site: any other address goes to the home page.
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule ^.+$ / [R=301,L]`
  }
</IfModule>

<IfModule mod_headers.c>
${security.join('\n')}
  Header unset X-Powered-By

  # The page itself is always checked for updates; the hashed build files never change.
  <FilesMatch "\\.html$">
    Header set Cache-Control "no-cache"
  </FilesMatch>
  <FilesMatch "^(main|chunk|polyfills|styles)-.+\\.(js|css)$">
    Header set Cache-Control "public, max-age=31536000, immutable"
  </FilesMatch>
  <FilesMatch "\\.(woff2?|jpe?g|png|webp|svg|ico)$">
    Header set Cache-Control "public, max-age=604800"
  </FilesMatch>
  <FilesMatch "\\.pdf$">
    Header set Cache-Control "public, max-age=86400"
  </FilesMatch>
</IfModule>

<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/css text/plain text/xml text/javascript application/javascript application/json application/xml image/svg+xml
</IfModule>
`;
}

function escapeRe(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
