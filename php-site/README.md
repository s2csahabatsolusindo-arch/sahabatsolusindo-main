# Sahabat Jaya Solusindo — PHP Version

Static HTML/PHP/CSS port of the site.

## Files
- `index.php` — main page (server-rendered with PHP)
- `styles.css` — all styling
- `script.js` — hero carousel + clients scroller
- `assets/` — hero images

## Run locally
```bash
cd php-site
php -S localhost:8000
```
Then open http://localhost:8000

## Deploy
Upload the `php-site/` folder to any PHP-enabled web host (shared hosting, cPanel, Apache, Nginx+PHP-FPM). No database required.

The contact form uses PHP `mail()` — configure your host's SMTP or replace with an SMTP library (e.g., PHPMailer) for reliable delivery.
