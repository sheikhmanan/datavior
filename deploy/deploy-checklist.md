# Datavior — Hostinger Deployment Checklist

## Prerequisites

- [ ] Node.js 18+ available locally (`node --version`)
- [ ] `npm` available locally
- [ ] FTP/SFTP credentials for Hostinger ready (Hostinger → Hosting → Manage → FTP Accounts)
- [ ] `config.php` created (copy `backend/api/config.example.php`, fill in real values)

---

## Step 1 — Build the frontend

```bash
cd frontend
npm install
npm run build
# Output is in: frontend/out/
```

Verify the build succeeded:

```bash
ls frontend/out/
# You should see: index.html  case-studies/  writing/  contact/  _next/  ...
```

---

## Step 2 — What goes where on Hostinger

```
Hostinger public_html/
├── index.html                    ← from frontend/out/index.html
├── case-studies/                 ← from frontend/out/case-studies/
│   ├── index.html
│   ├── enterprise-rag-assistant/
│   │   └── index.html
│   ├── multi-tenant-ai-saas/
│   │   └── index.html
│   └── ai-observability-mttr/
│       └── index.html
├── writing/                      ← from frontend/out/writing/
├── contact/                      ← from frontend/out/contact/
├── 404/                          ← from frontend/out/404/
├── _next/                        ← from frontend/out/_next/ (JS/CSS assets)
├── robots.txt                    ← from frontend/out/robots.txt
├── sitemap.xml                   ← from frontend/out/sitemap.xml
├── .htaccess                     ← from deploy/public_html.htaccess  ← RENAME on upload
└── api/
    ├── contact.php               ← from backend/api/contact.php
    ├── config.php                ← your filled-in config (NOT config.example.php)
    └── .htaccess                 ← from backend/api/.htaccess
```

> **Note:** Hostinger's file manager may hide `.htaccess` files. Enable "Show hidden files" in the file manager, or upload via FTP/SFTP.

---

## Step 3 — Upload files

### Option A: Hostinger File Manager (browser)

1. Log into hPanel → Hosting → Manage → File Manager
2. Navigate to `public_html/`
3. Upload all contents of `frontend/out/` into `public_html/`
4. Upload `deploy/public_html.htaccess` → rename to `.htaccess` in `public_html/`
5. Create `public_html/api/` folder
6. Upload `backend/api/contact.php` → `public_html/api/contact.php`
7. Upload `backend/api/config.php` (your filled-in copy) → `public_html/api/config.php`
8. Upload `backend/api/.htaccess` → `public_html/api/.htaccess`

### Option B: rsync over SFTP (faster for re-deploys)

```bash
# Replace USER and HOST with your Hostinger SFTP credentials
rsync -avz --delete \
    frontend/out/ \
    USER@HOST:public_html/

# Upload .htaccess separately (rsync may skip dotfiles)
scp deploy/public_html.htaccess USER@HOST:public_html/.htaccess

# Upload API files
ssh USER@HOST "mkdir -p public_html/api"
scp backend/api/contact.php    USER@HOST:public_html/api/contact.php
scp backend/api/config.php     USER@HOST:public_html/api/config.php
scp backend/api/.htaccess      USER@HOST:public_html/api/.htaccess
```

---

## Step 4 — Permissions

Set the following permissions via Hostinger File Manager or `chmod` over SSH:

| File/Dir                       | Permission |
|--------------------------------|-----------|
| `public_html/`                 | 755       |
| `public_html/*.html`           | 644       |
| `public_html/_next/`           | 755       |
| `public_html/.htaccess`        | 644       |
| `public_html/api/contact.php`  | 644       |
| `public_html/api/config.php`   | 600 ← protect this |
| `public_html/api/.htaccess`    | 644       |

---

## Step 5 — Submission log directory (optional)

If you want submissions logged to a CSV, place the log file **outside** `public_html`:

1. Find your Hostinger home directory path (SSH in and run `echo $HOME`)
   It will be something like `/home/u123456789/`
2. Create the log file: `touch /home/u123456789/datavior_submissions.csv`
3. Set permission: `chmod 600 /home/u123456789/datavior_submissions.csv`
4. In `config.php`, set:
   ```php
   define('LOG_FILE', '/home/u123456789/datavior_submissions.csv');
   ```
5. Re-upload `config.php`

---

## Step 6 — Test

- [ ] `https://www.datavior.com/` loads correctly
- [ ] `http://datavior.com/` redirects to `https://www.datavior.com/` (HTTPS + www)
- [ ] `/case-studies/` lists all three case studies
- [ ] `/case-studies/enterprise-rag-assistant/` renders correctly
- [ ] `/writing/` lists articles
- [ ] `/contact/` form submits successfully (check your inbox for notification email)
- [ ] `/contact/` form rejects empty name/email/message
- [ ] `/_next/static/` assets have `Cache-Control: immutable` header (check DevTools → Network)
- [ ] Booking CTA opens Calendly in a new tab

---

## Step 7 — DNS check

Ensure Hostinger nameservers are active for datavior.com.
In Hostinger hPanel → Domains → datavior.com → DNS Zone — your A/CNAME records should point to Hostinger's server IP.

SSL: Hostinger provides free Let's Encrypt SSL. Activate at hPanel → SSL.

---

## Re-deploy workflow (after content updates)

```bash
cd frontend
npm run build
rsync -avz --delete frontend/out/ USER@HOST:public_html/
scp deploy/public_html.htaccess USER@HOST:public_html/.htaccess
```

API and config files only need re-upload if they changed.
