<?php
$services = [
  ['icon' => 'network', 'title' => 'IT Infrastructure', 'desc' => 'End-to-end network architecture, data center integration, and strategic IT consulting to support sustainable business growth.'],
  ['icon' => 'cpu', 'title' => 'IT Products', 'desc' => 'Reliable hardware — servers, PCs, printers — paired with essential software: operating systems, security tools, and productivity suites.'],
  ['icon' => 'wrench', 'title' => 'IT Services', 'desc' => 'Installation of CCTV and attendance systems, website development, ongoing IT support, and professional IT outsourcing.'],
  ['icon' => 'shield', 'title' => 'Electronic Security', 'desc' => 'Complete security solutions — real-time CCTV surveillance, access control systems, and intelligent alarm systems.'],
];

$features = [
  ['icon' => 'sparkles', 'title' => 'Innovative Products', 'desc' => 'Cutting-edge solutions engineered for efficiency and scale, turning operational challenges into measurable outcomes.'],
  ['icon' => 'users', 'title' => 'Dedicated Team', 'desc' => 'Skilled professionals working as an extension of your team, focused on delivering results and lasting partnerships.'],
  ['icon' => 'clock', 'title' => '24/7 Technical Support', 'desc' => 'Expert assistance available around the clock — minimizing downtime and keeping operations running smoothly.'],
];

$logoImages = [
  ['src' => 'assets/logo-sjs.png',  'alt' => 'Our Company Logo'],
  ['src' => 'assets/logo-text.png',  'alt' => 'Our Company Name'],
];

$heroImages = [
  ['src' => 'assets/hero.png',  'alt' => 'Documentation 1'],
  ['src' => 'assets/hero2.png', 'alt' => 'Documentation 2'],
  ['src' => 'assets/hero3.png', 'alt' => 'Documentation 3'],
  ['src' => 'assets/hero4.png', 'alt' => 'Documentation 4'],
  ['src' => 'assets/hero5.png', 'alt' => 'Documentation 5'],
  ['src' => 'assets/hero6.png', 'alt' => 'Documentation 6'],
];

$clients = [];
for ($i = 1; $i <= 21; $i++) {
  $clients[] = "https://sahabatsolusindo.com/assets/images/client/client-{$i}.png";
}

// Handle contact form (simple mailto redirect fallback if PHP mail not set)
$sent = false;
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
  $name    = trim($_POST['name']    ?? '');
  $email   = trim($_POST['email']   ?? '');
  $message = trim($_POST['message'] ?? '');
  if ($name && $email && $message) {
    $to      = 'admin01@sahabatsolusindo.com';
    $subject = "Inquiry from {$name}";
    $body    = "{$message}\n\nFrom: {$name} ({$email})";
    $headers = "From: {$email}\r\nReply-To: {$email}\r\n";
    @mail($to, $subject, $body, $headers);
    $sent = true;
  }
}

function icon($name) {
  $icons = [
    'network' => '<path d="M9 2h6v6H9zM3 16h6v6H3zM15 16h6v6h-6zM12 8v4M6 16v-2h12v2"/>',
    'cpu'     => '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 2v2M15 2v2M9 20v2M15 20v2M2 9h2M2 15h2M20 9h2M20 15h2"/>',
    'wrench'  => '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.5-2.5 2.5-2.5z"/>',
    'shield'  => '<path d="M12 2l8 4v6c0 5-3.5 9-8 10-4.5-1-8-5-8-10V6l8-4z"/><path d="m9 12 2 2 4-4"/>',
    'sparkles'=> '<path d="M12 3l2 5 5 2-5 2-2 5-2-5-5-2 5-2 2-5z"/>',
    'users'   => '<circle cx="9" cy="8" r="4"/><path d="M2 21c0-4 3-7 7-7s7 3 7 7"/><circle cx="17" cy="6" r="3"/><path d="M22 19c0-3-2-5-5-5"/>',
    'clock'   => '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    'chevronL'=> '<path d="m15 6-6 6 6 6"/>',
    'chevronR'=> '<path d="m9 6 6 6-6 6"/>',
    'arrow'   => '<path d="M5 12h14M13 6l6 6-6 6"/>',
    'mail'    => '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    'phone'   => '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.6a2 2 0 0 1-.5 2.1L8 9.6a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.8.3 1.7.5 2.6.6A2 2 0 0 1 22 16.9z"/>',
    'pin'     => '<path d="M12 22s8-7.5 8-13a8 8 0 1 0-16 0c0 5.5 8 13 8 13z"/><circle cx="12" cy="9" r="3"/>',
    'facebook'=> '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
    'instagram'=>'<rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>',
  ];
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' . ($icons[$name] ?? '') . '</svg>';
}
?><!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Sahabat Jaya Solusindo — IT Solution Partner For Your Business</title>
<meta name="description" content="IT solution partner for your business — infrastructure, hardware, services, and security systems since 2009.">
<meta property="og:title" content="Sahabat Jaya Solusindo — IT Solution Partner">
<meta property="og:description" content="Infrastructure, hardware, services, and security systems since 2009.">
<meta property="og:type" content="website">
<meta name="twitter:card" content="summary_large_image">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="styles.css">
</head>
<body>

<header class="nav">
  <div class="container nav-inner">
    <a href="#top" class="brand">
      <img src="assets/logo-sjs.png" alt="Sahabat Solusindo Logo" class="brand-logo">
      <img src="assets/logo-text.png" alt="Sahabat Solusindo" class="brand-text">
    </a>
    <nav class="nav-links">
      <a href="#about">About</a>
      <a href="#services">Services</a>
      <a href="#why">Why Us</a>
      <a href="#clients">Clients</a>
      <a href="#contact">Contact</a>
    </nav>
    <a href="#contact" class="btn btn-primary btn-sm">Get in touch <?= icon('arrow') ?></a>
  </div>
</header>

<section id="top" class="hero">
  <div class="container hero-grid">
    <div>
      <span class="badge"><span class="badge-dot"></span> Established 2009</span>
      <h1 class="hero-title">IT solution partner<br><span class="accent">for your business.</span></h1>
      <p class="hero-lead">We deliver the latest technology solutions — infrastructure, hardware, services, and security systems — engineered to help your business grow and operate with confidence.</p>
      <div class="hero-cta">
        <a href="#services" class="btn btn-accent">Explore services <?= icon('arrow') ?></a>
        <a href="#contact" class="btn btn-ghost">Contact us</a>
      </div>
    </div>

    <div class="carousel" id="hero-carousel">
      <button class="car-nav car-prev" data-dir="-1" aria-label="Previous"><?= icon('chevronL') ?></button>
      <button class="car-nav car-next" data-dir="1" aria-label="Next"><?= icon('chevronR') ?></button>
      <div class="car-track" id="hero-track">
        <?php foreach ($heroImages as $i => $img): ?>
          <div class="car-slide"><img src="<?= $img['src'] ?>" alt="<?= htmlspecialchars($img['alt']) ?>" loading="<?= $i===0?'eager':'lazy' ?>"></div>
        <?php endforeach; ?>
      </div>
      <div class="car-dots" id="hero-dots">
        <?php foreach ($heroImages as $i => $img): ?>
          <button class="dot<?= $i===0?' active':'' ?>" data-index="<?= $i ?>" aria-label="Slide <?= $i+1 ?>"></button>
        <?php endforeach; ?>
      </div>
    </div>
  </div>
</section>

<section id="about" class="section">
  <div class="container about-grid">
    <div>
      <p class="eyebrow">About us</p>
      <h2 class="h2">Built on 15+ years of trust.</h2>
    </div>
    <div class="about-body">
      <p>Established in 2009, <strong>Sahabat Jaya Solusindo</strong> provides the latest technology solutions tailored to your business needs. We understand the resource constraints many companies face, and we're here to answer the ever-changing demands of modern IT.</p>
      <p>With an experienced team behind every deployment, we help your business grow and operate at its full potential — from single installations to enterprise-wide infrastructure.</p>
      <dl class="stats">
        <div><dt>15+</dt><dd>Years</dd></div>
        <div><dt>21+</dt><dd>Clients</dd></div>
        <div><dt>24/7</dt><dd>Support</dd></div>
      </dl>
    </div>
  </div>
</section>

<section id="services" class="section section-alt">
  <div class="container">
    <div class="section-head">
      <p class="eyebrow">Our services</p>
      <h2 class="h2">A complete stack for modern operations.</h2>
      <p class="muted">From network design to on-site security — one partner across every layer of your technology footprint.</p>
    </div>
    <div class="services-grid">
      <?php foreach ($services as $s): ?>
      <article class="service-card">
        <div class="service-head">
          <span class="icon-box"><?= icon($s['icon']) ?></span>
          <h3><?= $s['title'] ?></h3>
        </div>
        <p><?= $s['desc'] ?></p>
      </article>
      <?php endforeach; ?>
    </div>
  </div>
</section>

<section id="why" class="section">
  <div class="container">
    <div class="section-head">
      <p class="eyebrow">Why choose us</p>
      <h2 class="h2">Reliable by design. Responsive by default.</h2>
    </div>
    <div class="feature-grid">
      <?php foreach ($features as $f): ?>
      <div class="feature-card">
        <span class="feature-icon"><?= icon($f['icon']) ?></span>
        <h3><?= $f['title'] ?></h3>
        <p><?= $f['desc'] ?></p>
      </div>
      <?php endforeach; ?>
    </div>
  </div>
</section>

<section id="clients" class="section section-alt">
  <div class="container">
    <div class="section-head center">
      <p class="eyebrow">Our clients</p>
      <h2 class="h2">Trusted by businesses across Indonesia.</h2>
      <p class="muted">Reliable IT solutions, from advanced hardware installations to comprehensive security systems.</p>
    </div>
    <div class="clients-wrap">
      <button class="car-nav car-prev light" id="clients-prev" aria-label="Scroll left"><?= icon('chevronL') ?></button>
      <button class="car-nav car-next light" id="clients-next" aria-label="Scroll right"><?= icon('chevronR') ?></button>
      <div class="clients-scroll" id="clients-scroll">
        <?php foreach ($clients as $i => $c): ?>
          <div class="client-card"><img src="<?= $c ?>" alt="Client <?= $i+1 ?>" loading="lazy"></div>
        <?php endforeach; ?>
      </div>
    </div>
  </div>
</section>

<section id="contact" class="section">
  <div class="container contact-grid">
    <div>
      <p class="eyebrow">Contact</p>
      <h2 class="h2">Let's talk about your next project.</h2>
      <p class="muted">Drop us a line and our team will get back to you shortly to discuss the right solution for your business.</p>
      <ul class="contact-list">
        <li><span class="icon-box"><?= icon('pin') ?></span><div><p class="lbl">Head Office</p><p class="val">No 15 Blok, Jl. Jatayu 8, Jl. Taman Harapan Indah, Jelambar Baru, Grogol Petamburan, West Jakarta 11470</p></div></li>
        <li><span class="icon-box"><?= icon('mail') ?></span><div><p class="lbl">Email</p><a href="mailto:admin01@sahabatsolusindo.com" class="val">admin01@sahabatsolusindo.com</a></div></li>
        <li><span class="icon-box"><?= icon('phone') ?></span><div><p class="lbl">Phone</p><a href="tel:+6282239778887" class="val">+62 822 3977 8887</a></div></li>
        <li><span class="icon-box"><?= icon('instagram') ?></span><div><p class="lbl">Instagram</p><a href="https://www.instagram.com/sahabatsolusindo" target="_blank" rel="noopener" class="val">@sahabatsolusindo</a></div></li>
        <li><span class="icon-box"><?= icon('facebook') ?></span><div><p class="lbl">Facebook</p><a href="https://www.facebook.com/sahabatsolusindo" target="_blank" rel="noopener" class="val">Sahabat Solusindo</a></div></li>
      </ul>
    </div>
    <form class="contact-form" method="post" action="#contact">
      <?php if ($sent): ?><div class="alert">Thanks — your message has been sent.</div><?php endif; ?>
      <label>Name<input name="name" required></label>
      <label>Email<input name="email" type="email" required></label>
      <label>Message<textarea name="message" rows="5" required></textarea></label>
      <button type="submit" class="btn btn-primary btn-block">Send message <?= icon('arrow') ?></button>
    </form>
  </div>
</section>

<footer class="footer">
  <div class="container footer-inner">
    <div class="footer-left">
      <img src="assets/logo-sjs.png" alt="Sahabat Solusindo Logo" class="footer-logo">
      <span class="muted">© <?= date('Y') ?> PT Sahabat Jaya Solusindo. All rights reserved.</span>
    </div>

    <p class="muted small">IT Solution Partner For Your Business</p>
  </div>
</footer>

<script src="script.js"></script>
</body>
</html>
