# Deploying the two BKG websites to the school's own hosting

Both websites are plain files (HTML, JavaScript, images, PDFs) plus one small PHP file for the forms.
They run on ordinary Linux hosting with **Apache or LiteSpeed and PHP 7.4 or later**, which is what
cPanel, Hostinger, GoDaddy, BigRock and similar shared plans provide. No Node.js or database is needed.

| Website | Domain | Upload package |
|---|---|---|
| BKG Global School | bkgglobalschool.com | `dist/hosting/bkgglobalschool.com.zip` |
| BKG PU College | bkgpucollege.com | `dist/hosting/bkgpucollege.com.zip` |
| BKG Group gateway | bkgedu.in | `dist/hosting/bkgedu.in.zip` |

bkgedu.in is a single static page (`projects/bkg-group`) linking to the two websites, with no forms and no PHP.
Any other address on it redirects to the page. Upload it the same way (step 5); steps 2 and 3 don't apply.

## On Hostinger (the school's hosting)

- Hostinger runs LiteSpeed, which reads `.htaccess` like Apache. PHP 8.x is the default; keep it at 7.4 or later.
- **Add both domains as websites** in hPanel (*Websites → Add website*). Each gets its own folder:
  `domains/bkgglobalschool.com/public_html` and `domains/bkgpucollege.com/public_html`.
- **SSL:** *Websites → Manage → Security → SSL* → install the free certificate on each domain (and `www.`).
- **Mailbox for the forms:** *Emails → Create email account*, for example `website@bkgglobalschool.com`.
  SMTP is `smtp.hostinger.com`, port 465, SSL (already the default in `config.sample.php`).
- **Upload:** *Websites → Manage → Files → File Manager* → open `public_html` → upload the zip →
  right-click → *Extract*. Or by FTP (*Files → FTP Accounts*), or SSH on Business plans and above.
- **Form submissions** are saved in `domains/<domain>/bkg-form-submissions/<domain>/`, next to `public_html`.
- **Cache:** if the hPanel *CDN* or *LiteSpeed Cache* is on, purge it after each upload.

## What each package contains

- The website itself (`index.html`, the build files, `images/`, `docs/`).
- `.htaccess`, the Apache settings, generated from the Netlify `_redirects` and `_headers` files:
  - every address goes to `https://` without `www`;
  - old WordPress page addresses redirect permanently (301) to their new pages;
  - old WordPress system addresses (`/wp-admin`, `/wp-content/…`) answer "gone" (410);
  - the same security headers as on Netlify (HSTS without `preload`, so subdomains such as webmail are not affected);
  - caching and compression;
  - any other address is handled by the Angular app, so links to inner pages work.
- `robots.txt` and `sitemap.xml` (every page and blog article).
- `api/form.php`, the form handler that replaces Netlify Forms:
  - emails each submission to the office (the application form attaches the student's photo);
  - keeps a copy of every submission in a CSV file per form (opens in Excel) and the photos, in a folder **outside** `public_html`, so they can't be opened from the web;
  - rejects posts from other websites, filled spam-trap fields, unknown fields and non-image "photos";
  - limits each visitor to 8 submissions per 10 minutes.
- `api/forms.json`, the list of allowed forms and fields, taken from the site's own `index.html`.
- `api/config.php`, the email settings. **Not included until it is filled in** (see step 2).

## Steps

1. **SSL certificate.** In the hosting control panel, make sure each domain has a working certificate
   (cPanel: *SSL/TLS Status → Run AutoSSL*, or Let's Encrypt). Do this first: the `.htaccess` sends every
   visitor to `https://`, which fails without a certificate.

2. **Form email settings.** Create a mailbox on each domain for the website to send from, for example
   `website@bkgglobalschool.com` and `website@bkgpucollege.com`. Then:
   - copy `hosting/api/config.sample.php` to `hosting/school.config.php` and `hosting/pu.config.php`;
   - fill in who receives each form, the sending mailbox, and its SMTP details (cPanel: *Email Accounts →
     Connect Devices* shows the server name and port).

   These two files hold the mailbox password, so git ignores them. Keep them out of email and chat.

3. **Build the packages.** Run `npm run package:hosting` (or `npm run package:hosting -- school` / `-- pu`
   for one site). With the config files present, `api/config.php` is included automatically.

4. **Back up the old website.** Both domains currently run WordPress. In the control panel, download a full
   backup (files and database) of each before removing anything.

5. **Upload.** For each domain, empty its web folder (usually `public_html`, or the folder the control
   panel shows for that domain), upload the zip, and use *File Manager → Extract*. The hidden `.htaccess`
   file must be at the top of that folder, next to `index.html`. If the control panel hides dot-files,
   turn on *Show hidden files* to check.

6. **Check, on each domain.**
   - The home page and a few inner pages open, and refreshing an inner page works.
   - `http://` and `www.` addresses redirect to `https://` without `www`.
   - An old address such as `/contact-us` redirects to `/contact`.
   - `/api/config.php` shows "Forbidden".
   - Send one contact form and one application with a photo: both emails arrive, and the
     `bkg-form-submissions` folder next to `public_html` has the CSV files.

7. **Google.** In Google Search Console, add both domains (if not already) and submit
   `https://bkgglobalschool.com/sitemap.xml` and `https://bkgpucollege.com/sitemap.xml`.

## Updating the sites later

Make the change, run `npm run package:hosting`, and upload the new zip the same way. Uploading replaces
the old files; the form submissions are stored outside `public_html` and are not touched.

## If the hosting is different

- **Nginx** (some VPS plans): `.htaccess` is ignored. The same rules need an Nginx server block.
- **Windows / IIS**: the rules need a `web.config` file, and PHP must be installed.
- **No PHP**: the forms need another service (for example Formspree), configured in
  `src/app/shared/netlify-forms.ts`.
- **Both domains on one hosting account**: fine. Each domain has its own folder; upload each package to its own folder.

## Notes

- The campus switch and the "Visit BKG PU College" button link to the real domains on any address other
  than `localhost` and `*.netlify.app`.
- The Netlify test sites keep working as before and still use Netlify Forms.

## Copying form submissions into a Google Sheet (optional)

Every submission is emailed and saved on the server. It can also be added as a row in a Google Sheet,
one tab per form (for example "BKG PU College website – PU online application"). Both websites can share one sheet.

1. In Google Drive, create a spreadsheet, for example "BKG website enquiries".
2. In it: *Extensions → Apps Script*. Delete what is there and paste the contents of `hosting/google-sheet/Code.gs`.
3. Change `const SECRET = 'CHANGE-ME';` to a long random word, and save.
4. *Deploy → New deployment →* type *Web app*; *Execute as: Me*; *Who has access: Anyone* → *Deploy*,
   allow the permissions, and copy the **Web app URL** (it ends in `/exec`).
5. On each website, open `public_html/api/config.php` in File Manager and fill in:
   `'google_sheet' => ['url' => '<the /exec URL>', 'secret' => '<the same word as SECRET>']`.
6. Send a test enquiry: a new tab with a header row appears in the sheet.

Photos from the application forms are not put in the sheet; the row says the photo is attached to the email.
If the sheet can't be reached, the website still emails and saves the submission and logs the failure.

## bkgedu.in careers page: vacancies from a Google Sheet

`bkgedu.in/careers/` lists the vacancies and has an online application form (CV as PDF or Word, up to 5 MB).
Applications are emailed to the recipients in `hosting/group.config.php` (uploaded as `api/config.php`),
and the CV is attached. A copy of each one is also saved on the server in `bkg-form-submissions/bkgedu.in/`.

The vacancy list can come from a Google Sheet, so the office can update it without a developer:

1. The sheet has these columns: **Institution | Category | Position | Section | Openings | Status**
   (a template is in `hosting/google-sheet/vacancies-template.csv`).
   - **Category:** "Teaching" or "Admin & support".
   - **Section:** e.g. Primary, High School. Rows with the same position are shown on one card.
   - **Openings:** a row is shown while this is above 0.
   - **Status:** a row is hidden if this is "Closed", "Filled" or "On hold".
2. In the sheet, choose **File → Share → Publish to web**, pick the vacancies tab and **Comma-separated values (.csv)**, then **Publish**. Copy the link.
3. Put the link in `careers.js`, in `const SHEET_CSV = '…';`, and upload `careers.js` again.

The website reads the sheet on every visit. Google refreshes the published copy within about 5 minutes of an edit.
If the sheet can't be read, the page shows the list that is written into `careers/index.html`.
