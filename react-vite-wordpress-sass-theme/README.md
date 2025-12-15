# Andrei WordPress Theme (XAMPP + Vite + React)

This repo/theme is built to run a local WordPress install on **Windows + XAMPP**, with:
- **SCSS** (component partials, mixins, media queries)
- **React (Vite build)** for interactive “islands”
- **Composer + WordPress stubs** so VS Code/Intelephense recognizes WordPress functions (no red squiggles)

---

## 1) Prerequisites (install once on a new PC)

### Required
- **XAMPP** (Apache + MySQL/MariaDB + PHP)  
  Installed in this setup at: `D:\xampp\`
- **Node.js** (LTS recommended) + npm
- **Git**
- **VS Code**
- **Composer** (PHP package manager)

### VS Code Extensions
- **PHP Intelephense**

---

## 2) XAMPP Setup

### Start services
Open XAMPP Control Panel and start:
- **Apache**
- **MySQL**

### If MySQL fails because port 3306 is in use
You have two options:
1) Stop the other MySQL service using port 3306 (recommended if unused)
2) Change XAMPP MySQL port (e.g. 3307) and update phpMyAdmin + WP config accordingly.

---

## 3) Create the local WordPress site

### Folder location
Place your WordPress install here:
`D:\xampp\htdocs\zaitswash\`

### Database
Go to: `http://localhost/phpmyadmin`
Create DB:
- `zaitswash_wp` (utf8mb4)

### wp-config.php (typical XAMPP)
--- `php`
define('DB_NAME', 'yourDbName');
define('DB_USER', 'root');
define('DB_PASSWORD', '');
define('DB_HOST', '127.0.0.1'); // or 127.0.0.1:3307 if you changed port
define('DB_CHARSET', 'utf8mb4');

---


## 4) Theme location

Theme folder:
D:\xampp\htdocs\zaitswash\wp-content\themes\zaitswash-theme

Activate it:
WP Admin → Appearance → Themes → Andrei Theme → Activate


## 5) Node/Vite setup (React + SCSS build)
cd D:\xampp\htdocs\zaitswash\wp-content\themes\zaitswash-theme
npm install
npm run build
npm run build -- --watch


## 6) Composer + WordPress stubs (fix VS Code “Undefined function wp_footer()”)
Make sure PHP is available in terminal `php -v`

6.1 Install Composer

Install Composer from:
https://getcomposer.org/download/

During install, when asked for PHP path, choose:
D:\xampp\php\php.exe

Verify:  `composer -V`

Install WordPress stubs inside the theme

`composer init --no-interaction`
`composer require --dev php-stubs/wordpress-stubs`

## 7) VS Code / Intelephense settings (important)
Open User settings.json in VS Code and set:
{
  "php.validate.executablePath": "D:/xampp/php/php.exe",

  "intelephense.environment.includePaths": [
    "D:/xampp/htdocs/zaitswash/wp-content/themes/zaitswash-theme/vendor/php-stubs/wordpress-stubs"
  ],

  "intelephense.files.maxSize": 20000000
}

