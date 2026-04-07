# Tailwind Blue Dark Coaching Website

Single-page personal coaching website built for GitHub Pages using:
- `HTML`
- `Tailwind CSS (CDN, no build step)`
- `Vanilla JavaScript`

## Files
- `index.html`: Page structure, design, and Tailwind setup
- `script.js`: Editable profile data and dynamic rendering
- `assets/profile-placeholder.svg`: Placeholder profile image

## Customize Your Details
Open `script.js` and edit `profileData`:
- `name`
- `headline`
- `bio`
- `email`
- `calendlyUrl`
- `achievements[]`
- `services[]`
- `preparation[]`
- `agb[]`

Important:
- Set `calendlyUrl` to your real booking URL to enable the booking button.
- Replace `assets/profile-placeholder.svg` with your own image if you want.

## Local Preview
From this folder, run:

```bash
python3 -m http.server 8080
```

Then open:

```text
http://localhost:8080
```

## Publish on GitHub Pages (New Repo)
1. Create a new empty GitHub repository (for example: `coding-coaching-site`).
2. In this folder, run:

```bash
git init
git add .
git commit -m "Initial Tailwind coaching website"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

3. On GitHub, open your repo:
   - `Settings` -> `Pages`
   - `Build and deployment` -> `Source: Deploy from a branch`
   - Branch: `main`, Folder: `/ (root)`
   - Save

4. Wait for deployment and open your Pages URL.

## Notes
- This site uses relative paths, so it works for:
  - `https://<username>.github.io/`
  - `https://<username>.github.io/<repo-name>/`
- The style is designed mobile-first and scales to desktop.
