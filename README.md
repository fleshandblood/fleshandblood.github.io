# Moshiur Rahman — Personal Website

Official personal website for **MD MOSHIUR RAHMAN MIA**, publicly known as **Moshiur Rahman**, hosted at [https://moshiurrahman.me](https://moshiurrahman.me).

Built with pure HTML5, CSS3, and Vanilla JavaScript for direct static deployment on GitHub Pages with no build step or external dependencies.

## Project Structure

```text
moshiurrahman.me/
├── index.html
├── about.html
├── contact.html
├── assets/
│   ├── css/
│   │   ├── style.css
│   │   └── responsive.css
│   ├── js/
│   │   └── main.js
│   ├── images/
│   │   ├── portrait.jpg
│   │   └── favicon.png
│   └── icons/
│       ├── arrow-right.svg
│       ├── globe.svg
│       ├── mail.svg
│       ├── map-pin.svg
│       ├── menu.svg
│       └── user.svg
├── CNAME
├── robots.txt
├── sitemap.xml
└── README.md
```

## Pre-Publication Checklist

Before publishing publicly or linking from a Meta advertising disclaimer, review and confirm:

1. **Public Location / Address:** Confirm the exact public location (`Manikhat, Sujanagar, Pabna, Bangladesh`) across `index.html`, `about.html`, and `contact.html`.
2. **Portrait Image:** Replace `assets/images/portrait.jpg` with an approved portrait photograph (recommended `800×1000` pixels, `4:5` aspect ratio, JPEG). No HTML or CSS edits are needed as long as the filename remains `assets/images/portrait.jpg`.
3. **Contact Email:** Confirm `contact@moshiurrahman.me` is active and monitored.
4. **Biographical Details:** Update any additional verified details directly inside `about.html` and `index.html`. Never publish sensitive personal documents, NID numbers, or dates of birth.

## Local Preview

- Open `index.html` directly in any modern browser, or run a local static server from the project root:

  ```bash
  python3 -m http.server 8080
  ```

  Then visit `http://localhost:8080`.

## Publishing to GitHub Pages

1. **Create a GitHub repository**
   - Create a new public repository on GitHub (for example, `moshiurrahman.me`).

2. **Push the website files**
   ```bash
   git init
   git add .
   git commit -m "Initial personal website for Moshiur Rahman"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```

3. **Enable GitHub Pages**
   - Open your repository on GitHub and go to **Settings > Pages**.
   - Under **Build and deployment**, set **Source** to **Deploy from a branch**.
   - Select the `main` branch and `/ (root)` folder, then click **Save**.

## Connecting Custom Domain (`moshiurrahman.me`)

The repository already includes a `CNAME` file containing `moshiurrahman.me`.

1. **Configure DNS at your domain registrar**
   - Add four **A** records pointing the apex domain (`@`) to GitHub Pages IPv4 addresses:
     - `185.199.108.153`
     - `185.199.109.153`
     - `185.199.110.153`
     - `185.199.111.153`
   - Optionally add four **AAAA** records for IPv6:
     - `2606:50c0:8000::153`
     - `2606:50c0:8001::153`
     - `2606:50c0:8002::153`
     - `2606:50c0:8003::153`
   - Add a **CNAME** record for `www` pointing to `<your-username>.github.io.` so `www.moshiurrahman.me` redirects cleanly.

2. **Verify domain and enable HTTPS in GitHub**
   - Return to **Settings > Pages** in your GitHub repository.
   - Confirm **Custom domain** shows `moshiurrahman.me` (populated from `CNAME`).
   - Wait for the DNS check to pass, then check **Enforce HTTPS**.

3. **Verify live deployment**
   - Visit `https://moshiurrahman.me/`, `https://moshiurrahman.me/about.html`, and `https://moshiurrahman.me/contact.html`.
   - Confirm `https://moshiurrahman.me/robots.txt` and `https://moshiurrahman.me/sitemap.xml` are accessible.
