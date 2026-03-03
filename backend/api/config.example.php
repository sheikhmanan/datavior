<?php
/**
 * Datavior — Contact form configuration
 * ──────────────────────────────────────
 * COPY this file to config.php (same directory) and fill in real values.
 * config.php is gitignored and should never be committed.
 *
 * On Hostinger: upload config.php alongside contact.php in /public_html/api/
 * Prefer placing your log file OUTSIDE public_html — see LOG_FILE note below.
 */

// ── Email delivery ─────────────────────────────────────────────────────────

/**
 * Method: 'mail' or 'smtp'
 * - 'mail': uses PHP's built-in mail() — works on most shared hosting.
 * - 'smtp': uses PHPMailer via SMTP (more reliable, avoids spam filters).
 *   Requires PHPMailer. Install with: composer require phpmailer/phpmailer
 *   OR manually upload PHPMailer to /public_html/vendor/ and adjust the
 *   require path in contact.php.
 */
define('MAIL_METHOD', 'mail'); // 'mail' | 'smtp'

/** Where notification emails are sent */
define('MAIL_TO', 'sheikhmanan@datavior.com');

/** From address shown in received emails */
define('MAIL_FROM', 'noreply@datavior.com');

/** Subject prefix for contact form emails */
define('MAIL_SUBJECT_PREFIX', '[Datavior Contact]');

// ── SMTP settings (only used if MAIL_METHOD = 'smtp') ──────────────────────
define('SMTP_HOST', 'smtp.hostinger.com');  // Hostinger SMTP host
define('SMTP_PORT', 587);                   // 587 for TLS, 465 for SSL
define('SMTP_SECURE', 'tls');               // 'tls' | 'ssl'
define('SMTP_USER', 'noreply@datavior.com');
define('SMTP_PASS', 'YOUR_SMTP_PASSWORD');  // ← fill in

// ── Storage ────────────────────────────────────────────────────────────────
/**
 * Path to the submission log file.
 *
 * RECOMMENDED: place OUTSIDE public_html to prevent direct web access.
 * On Hostinger, your home directory is typically /home/u123456789/
 * Find it by creating a PHP file that calls getcwd() or dirname(__FILE__).
 *
 * Example (outside public_html):
 *   define('LOG_FILE', '/home/u123456789/datavior_submissions.csv');
 *
 * Fallback (inside public_html, protected by .htaccess deny rule):
 *   define('LOG_FILE', __DIR__ . '/../../storage/submissions.csv');
 *
 * Set to '' to disable logging.
 */
define('LOG_FILE', '');  // ← fill in with absolute path

// ── Rate limiting ──────────────────────────────────────────────────────────
/** Max submissions per IP per hour */
define('RATE_LIMIT_MAX', 5);

/** Path to rate-limit lock files — must be writable, outside public_html */
define('RATE_LIMIT_DIR', sys_get_temp_dir() . '/datavior_ratelimit/');

// ── Cloudflare Turnstile (optional CAPTCHA) ────────────────────────────────
/**
 * Set TURNSTILE_ENABLED to true and add your Site Key + Secret Key from
 * https://dash.cloudflare.com/ → Turnstile.
 * Also add the Turnstile widget to ContactForm.tsx (client-side).
 */
define('TURNSTILE_ENABLED', false);
define('TURNSTILE_SECRET', 'YOUR_TURNSTILE_SECRET_KEY'); // ← fill in when enabled

// ── Security ───────────────────────────────────────────────────────────────
/**
 * Allowed origin(s) for CORS.
 * In production, set this to your exact domain.
 */
define('ALLOWED_ORIGIN', 'https://www.datavior.com');

// ── Debug ──────────────────────────────────────────────────────────────────
/**
 * Set to true ONLY on local/staging. Never in production.
 * When true, errors are exposed in JSON responses.
 */
define('DEBUG_MODE', false);
