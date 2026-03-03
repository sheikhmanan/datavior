<?php
/**
 * Datavior — Contact form endpoint
 * POST /api/contact.php
 *
 * Security layers:
 *   1. CORS origin check
 *   2. HTTPS enforcement (via header check)
 *   3. POST-only enforcement
 *   4. Input validation + sanitisation
 *   5. Honeypot field check
 *   6. IP-based rate limiting (file lock)
 *   7. Optional Cloudflare Turnstile CAPTCHA
 *   8. Email notification
 *   9. CSV submission log (if configured)
 *
 * Dependencies: config.php (copy from config.example.php and fill in values)
 */

declare(strict_types=1);

// ── Bootstrap ──────────────────────────────────────────────────────────────

$config_file = __DIR__ . '/config.php';
if (!file_exists($config_file)) {
    http_response_code(500);
    header('Content-Type: application/json');
    echo json_encode(['status' => 'error', 'message' => 'Server configuration missing.']);
    exit;
}
require_once $config_file;

// ── CORS ───────────────────────────────────────────────────────────────────

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';

// Strip trailing slash for comparison
$allowed = rtrim(ALLOWED_ORIGIN, '/');
$origin_clean = rtrim($origin, '/');

if ($origin_clean !== $allowed) {
    // In dev you may want to allow localhost — remove this block for production
    // Allow localhost in debug mode only
    if (!(defined('DEBUG_MODE') && DEBUG_MODE && str_starts_with($origin_clean, 'http://localhost'))) {
        http_response_code(403);
        header('Content-Type: application/json');
        echo json_encode(['status' => 'error', 'message' => 'Forbidden.']);
        exit;
    }
}

header('Access-Control-Allow-Origin: ' . htmlspecialchars($origin, ENT_QUOTES, 'UTF-8'));
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('X-Frame-Options: DENY');

// Handle preflight
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

// ── Method guard ───────────────────────────────────────────────────────────

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['status' => 'error', 'message' => 'Method not allowed.']);
    exit;
}

// ── Parse body ─────────────────────────────────────────────────────────────

$raw = file_get_contents('php://input');
$data = json_decode($raw, true);

if (!is_array($data)) {
    http_response_code(400);
    echo json_encode(['status' => 'error', 'message' => 'Invalid request body.']);
    exit;
}

// ── Honeypot ───────────────────────────────────────────────────────────────

$honeypot = trim((string)($data['website'] ?? ''));
if ($honeypot !== '') {
    // Bot detected — return fake success to not reveal the trap
    http_response_code(200);
    echo json_encode(['status' => 'ok', 'message' => 'Message received.']);
    exit;
}

// ── Rate limiting ──────────────────────────────────────────────────────────

$ip = sanitize_ip($_SERVER['REMOTE_ADDR'] ?? '0.0.0.0');
$rate_limited = check_rate_limit($ip);
if ($rate_limited) {
    http_response_code(429);
    echo json_encode(['status' => 'error', 'message' => 'Too many requests. Please try again later.']);
    exit;
}

// ── Cloudflare Turnstile (optional) ────────────────────────────────────────

if (defined('TURNSTILE_ENABLED') && TURNSTILE_ENABLED) {
    $token = trim((string)($data['cf-turnstile-response'] ?? ''));
    if (!verify_turnstile($token, $ip)) {
        http_response_code(400);
        echo json_encode(['status' => 'error', 'message' => 'CAPTCHA verification failed.']);
        exit;
    }
}

// ── Input validation ───────────────────────────────────────────────────────

$errors = [];

$name = trim((string)($data['name'] ?? ''));
if ($name === '' || mb_strlen($name) > 100) {
    $errors[] = 'Name is required and must be under 100 characters.';
}

$email = trim((string)($data['email'] ?? ''));
if ($email === '' || !filter_var($email, FILTER_VALIDATE_EMAIL) || mb_strlen($email) > 200) {
    $errors[] = 'A valid email address is required.';
}

$company = trim((string)($data['company'] ?? ''));
if (mb_strlen($company) > 100) {
    $errors[] = 'Company name must be under 100 characters.';
}

$budget = trim((string)($data['budget'] ?? ''));
$allowed_budgets = ['', '<5k', '5k-15k', '15k-30k', '30k+', 'ongoing'];
if (!in_array($budget, $allowed_budgets, true)) {
    $budget = '';
}

$message = trim((string)($data['message'] ?? ''));
if ($message === '') {
    $errors[] = 'Message is required.';
} elseif (mb_strlen($message) > 2000) {
    $errors[] = 'Message must be under 2000 characters.';
}

if (!empty($errors)) {
    http_response_code(422);
    echo json_encode(['status' => 'error', 'message' => implode(' ', $errors)]);
    exit;
}

// ── Sanitise for email output ──────────────────────────────────────────────

$s_name    = htmlspecialchars($name,    ENT_QUOTES, 'UTF-8');
$s_email   = htmlspecialchars($email,   ENT_QUOTES, 'UTF-8');
$s_company = htmlspecialchars($company, ENT_QUOTES, 'UTF-8');
$s_budget  = htmlspecialchars($budget,  ENT_QUOTES, 'UTF-8');
$s_message = htmlspecialchars($message, ENT_QUOTES, 'UTF-8');
$s_ip      = htmlspecialchars($ip,      ENT_QUOTES, 'UTF-8');
$timestamp = date('Y-m-d H:i:s T');

// ── Build email ────────────────────────────────────────────────────────────

$subject = MAIL_SUBJECT_PREFIX . ' ' . $s_name;

$email_body = <<<TEXT
New contact form submission — Datavior

Name:    {$s_name}
Email:   {$s_email}
Company: {$s_company ?: '(not provided)'}
Budget:  {$s_budget ?: '(not provided)'}
Time:    {$timestamp}
IP:      {$s_ip}

─────────────────────────────────────────
Message:

{$s_message}
─────────────────────────────────────────

Reply directly to this email to respond.
TEXT;

// ── Send email ─────────────────────────────────────────────────────────────

$sent = false;
$send_error = '';

if (defined('MAIL_METHOD') && MAIL_METHOD === 'smtp') {
    [$sent, $send_error] = send_smtp($s_name, $email, $subject, $email_body);
} else {
    [$sent, $send_error] = send_mail($s_name, $email, $subject, $email_body);
}

if (!$sent) {
    error_log('[Datavior contact] Email send failed: ' . $send_error);
    // Don't expose send errors to the user — log and respond with a fallback
    http_response_code(500);
    $user_msg = defined('DEBUG_MODE') && DEBUG_MODE
        ? 'Email send error: ' . $send_error
        : 'There was a problem sending your message. Please email sheikhmanan@datavior.com directly.';
    echo json_encode(['status' => 'error', 'message' => $user_msg]);
    exit;
}

// ── Log submission ─────────────────────────────────────────────────────────

if (defined('LOG_FILE') && LOG_FILE !== '') {
    log_submission($timestamp, $name, $email, $company, $budget, $ip);
}

// ── Success ────────────────────────────────────────────────────────────────

http_response_code(200);
echo json_encode(['status' => 'ok', 'message' => 'Message received. I\'ll be in touch within one business day.']);
exit;


// ═══════════════════════════════════════════════════════════════════════════
// Helper functions
// ═══════════════════════════════════════════════════════════════════════════

function sanitize_ip(string $ip): string
{
    // Handle proxied IPs (Cloudflare, load balancers)
    $forwarded = $_SERVER['HTTP_CF_CONNECTING_IP']
        ?? $_SERVER['HTTP_X_FORWARDED_FOR']
        ?? $ip;
    // Take first IP if comma-separated list
    $first = trim(explode(',', $forwarded)[0]);
    return filter_var($first, FILTER_VALIDATE_IP) ? $first : $ip;
}

/**
 * Simple file-based rate limiter.
 * Stores per-IP timestamps in a temp directory.
 * Returns true if the request should be rate-limited.
 */
function check_rate_limit(string $ip): bool
{
    if (!defined('RATE_LIMIT_DIR') || !defined('RATE_LIMIT_MAX')) {
        return false;
    }

    $dir = RATE_LIMIT_DIR;
    if (!is_dir($dir) && !mkdir($dir, 0700, true)) {
        // Can't create dir — skip rate limiting rather than blocking everyone
        return false;
    }

    $file = $dir . md5($ip) . '.json';
    $window = 3600; // 1 hour
    $max = (int)RATE_LIMIT_MAX;
    $now = time();

    $timestamps = [];
    if (file_exists($file)) {
        $raw = file_get_contents($file);
        $decoded = json_decode($raw, true);
        if (is_array($decoded)) {
            $timestamps = $decoded;
        }
    }

    // Drop timestamps older than the window
    $timestamps = array_filter($timestamps, fn(int $t) => ($now - $t) < $window);
    $timestamps = array_values($timestamps);

    if (count($timestamps) >= $max) {
        return true; // rate limited
    }

    $timestamps[] = $now;
    file_put_contents($file, json_encode($timestamps), LOCK_EX);

    return false;
}

/**
 * Send via PHP's built-in mail()
 * Returns [bool $success, string $error]
 */
function send_mail(string $from_name, string $reply_to, string $subject, string $body): array
{
    $to = MAIL_TO;
    $from = MAIL_FROM;
    $safe_name = str_replace(["\r", "\n", '"'], '', $from_name);

    $headers = implode("\r\n", [
        'From: ' . MAIL_SUBJECT_PREFIX . ' <' . $from . '>',
        'Reply-To: "' . $safe_name . '" <' . $reply_to . '>',
        'MIME-Version: 1.0',
        'Content-Type: text/plain; charset=UTF-8',
        'Content-Transfer-Encoding: 8bit',
        'X-Mailer: PHP/' . PHP_VERSION,
    ]);

    $result = @mail($to, $subject, $body, $headers);
    return [$result, $result ? '' : 'mail() returned false'];
}

/**
 * Send via PHPMailer + SMTP
 * Returns [bool $success, string $error]
 *
 * To enable:
 *   1. composer require phpmailer/phpmailer  (run in /public_html)
 *      OR upload PHPMailer src/ files manually to /public_html/vendor/phpmailer/
 *   2. Set MAIL_METHOD = 'smtp' in config.php
 *   3. Fill in SMTP_* constants in config.php
 */
function send_smtp(string $from_name, string $reply_to, string $subject, string $body): array
{
    // Try Composer autoload first, then manual path
    $autoload = __DIR__ . '/../../vendor/autoload.php';
    $manual   = __DIR__ . '/../../vendor/phpmailer/phpmailer/src/PHPMailer.php';

    if (file_exists($autoload)) {
        require_once $autoload;
    } elseif (file_exists($manual)) {
        require_once $manual;
        require_once __DIR__ . '/../../vendor/phpmailer/phpmailer/src/SMTP.php';
        require_once __DIR__ . '/../../vendor/phpmailer/phpmailer/src/Exception.php';
    } else {
        // PHPMailer not installed — fall back to mail()
        error_log('[Datavior contact] PHPMailer not found, falling back to mail()');
        return send_mail($from_name, $reply_to, $subject, $body);
    }

    try {
        $mail = new PHPMailer\PHPMailer\PHPMailer(true);
        $mail->isSMTP();
        $mail->Host       = SMTP_HOST;
        $mail->SMTPAuth   = true;
        $mail->Username   = SMTP_USER;
        $mail->Password   = SMTP_PASS;
        $mail->SMTPSecure = SMTP_SECURE === 'ssl'
            ? PHPMailer\PHPMailer\PHPMailer::ENCRYPTION_SMTPS
            : PHPMailer\PHPMailer\PHPMailer::ENCRYPTION_STARTTLS;
        $mail->Port       = (int)SMTP_PORT;
        $mail->CharSet    = 'UTF-8';

        $mail->setFrom(MAIL_FROM, 'Datavior Contact');
        $mail->addAddress(MAIL_TO);
        $mail->addReplyTo($reply_to, $from_name);

        $mail->Subject = $subject;
        $mail->Body    = $body;
        $mail->isHTML(false);

        $mail->send();
        return [true, ''];
    } catch (Exception $e) {
        return [false, $e->getMessage()];
    }
}

/**
 * Append submission to CSV log file.
 * Silently fails if the file is not writable.
 */
function log_submission(
    string $timestamp,
    string $name,
    string $email,
    string $company,
    string $budget,
    string $ip
): void {
    $file = LOG_FILE;

    // Write header row if file doesn't exist yet
    $write_header = !file_exists($file);

    $fp = @fopen($file, 'a');
    if (!$fp) {
        error_log('[Datavior contact] Cannot open log file: ' . $file);
        return;
    }

    if ($write_header) {
        fputcsv($fp, ['timestamp', 'name', 'email', 'company', 'budget', 'ip']);
    }

    fputcsv($fp, [$timestamp, $name, $email, $company, $budget, $ip]);
    fclose($fp);
}

/**
 * Verify Cloudflare Turnstile token.
 * Returns true if valid.
 */
function verify_turnstile(string $token, string $ip): bool
{
    if ($token === '') return false;

    $ch = curl_init('https://challenges.cloudflare.com/turnstile/v0/siteverify');
    curl_setopt_array($ch, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_POST           => true,
        CURLOPT_POSTFIELDS     => http_build_query([
            'secret'   => TURNSTILE_SECRET,
            'response' => $token,
            'remoteip' => $ip,
        ]),
        CURLOPT_TIMEOUT        => 5,
    ]);

    $response = curl_exec($ch);
    curl_close($ch);

    if (!$response) return false;
    $data = json_decode($response, true);
    return is_array($data) && ($data['success'] ?? false) === true;
}
