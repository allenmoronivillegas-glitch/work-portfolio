# work-portfolio

Personal portfolio hosted on GitHub Pages.

## Files
- `index.html` - the website (design, sections, form logic)
- `site-data.js` - **the file you edit** for projects, achievements and EmailJS keys
- GitHub Pages publishes the site from the `main` branch root (`/(root)`) when the branch is updated.

## Add or edit a project
Open `site-data.js`, find `PROJECTS`, and copy one `{ ... }` block. Fill in the fields (leave `""` for a placeholder), keep the comma between blocks. Delete a block to remove a project. Put screenshots in an `images/` folder and set `image: "images/name.png"`.

## Add your badges and certificates
All Achievements cards are placeholders until you fill them in. Open `site-data.js`, find `ACHIEVEMENTS`, and fill one block:
- `badge: "images/badges/name.png"` for a round badge, or `image: "images/certs/name.jpg"` for a certificate picture (create those folders in the repo and upload the files).
- `title`, `description` and `date` for the text.
- `link` for an optional verification URL (leave `""` to keep the placeholder).
Copy a block to add more, delete a block to remove one. Leave a field as `""` to keep its placeholder.

## Set up EmailJS (contact form)
1. Create a free account at https://www.emailjs.com and log in.
2. **Email Services** > Add New Service > pick Gmail (or another) > connect your inbox. Copy the **Service ID**.
3. **Email Templates** > Create New Template. Set **To Email** to your own address. Use these variables in the subject/body:
   - Subject: `{{subject}}`
   - Body: `From: {{from_name}} ({{reply_to}})` and `{{message}}`
   - Set **Reply-To** to `{{reply_to}}`.
   Save, then copy the **Template ID**.
4. **Account** > General: copy your **Public Key**.
5. In `site-data.js`, replace the three `YOUR_EMAILJS_...` values in `EMAILJS_CONFIG`.
6. In EmailJS > Account > Security, you can restrict the key to `allenmoronivillegas-glitch.github.io`.
7. Push to GitHub, open the live site, send yourself a test message, and confirm it arrives.

Until all three values are replaced, the form keeps using the existing Web3Forms setup. Only the public key goes in the website. Never put a private key or SMTP password in these files.

## Local preview (Windows + Node.js)

- Run `start-preview.ps1` (or `.\start-preview.ps1`) from PowerShell to start a dependency-free local preview on `http://127.0.0.1:4173/` and open the Contact section.
- Run `stop-preview.ps1` (or `.\stop-preview.ps1`) to stop the preview started by that script.
- The preview uses Node.js built-in modules only; it does not modify project files.

## Publish the reviewed changes (Windows)
From the isolated review worktree, run `publish-reviewed-portfolio.ps1`. The script verifies the `origin` repository and that the worktree is based on the latest `origin/main`, stages only the reviewed portfolio files and named assets, runs `git diff --cached --check`, then asks you to type `PUSH` before committing and pushing to `main`. Other unstaged/untracked files are left out.

## Publish
The GitHub Pages workflow redeploys automatically after a successful push; check the Actions tab, then refresh https://allenmoronivillegas-glitch.github.io/work-portfolio/ (use Ctrl+F5).
