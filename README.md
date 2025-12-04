# GitHub Pages Election - Ready to Publish

This package contains a ready-to-publish static voting site that works on GitHub Pages.

Files:
- `vote.html` - public voting page
- `admin.html` - admin panel (password protected by simple client-side password)
- `tokens.js` - optional pre-generated tokens array
- `vote.js` / `admin.js` - logic for voting & admin
- `styles.css` - styling
- `README.md` - this file

## Quick publish steps

1. Create a GitHub repository named `election` (or any name you prefer).
2. Upload all files from this package to the repository root.
3. In GitHub -> Repository -> Settings -> Pages (or in modern GitHub: Settings -> Pages)
   - Set source to `main` branch and folder `/ (root)`
   - Save; GitHub will publish the site at:
     `https://<YOUR_GITHUB_USERNAME>.github.io/<REPO_NAME>/vote.html`

4. Open:
   - Voter page example:
     `https://<YOUR_GITHUB_USERNAME>.github.io/<REPO_NAME>/vote.html?token=abc123`
   - Admin page:
     `https://<YOUR_GITHUB_USERNAME>.github.io/<REPO_NAME>/admin.html`

## Important notes & next steps

- This system currently stores votes & used tokens in browser `localStorage`.
  - That means votes are stored on the browser where the votes were cast.
  - For centralised, tamper-resistant storage, upgrade to a backend (Firebase / Google Sheets).
- Admin password is client-side only (in `admin.js`), so do not consider it highly secure.
- Replace `ADMIN_PASSWORD` in `admin.js` to change the admin password.
- Replace candidate names in `vote.js` (the `CANDIDATES` array).
- When generating links using the admin panel, replace `USERNAME` and `REPO` in the downloaded links file with your GitHub username and repository name.

If you want, I can:
- Create the GitHub repository and upload files on your behalf (I will give exact commands and instructions — you must run them in your environment or provide a GitHub personal access token).
- Or guide you step-by-step to publish (I will provide exact clicks and commands).
