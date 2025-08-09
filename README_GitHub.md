# Bat Kings — GitHub Pages Setup

Follow these steps (no command line needed):

1. **Create a new repository** on GitHub (name it `bat-kings` or anything you like).
2. Click **Add file → Upload files**, then **drag & drop** *all* the files from this ZIP (including `.nojekyll`) into the repo. Click **Commit changes**.
3. Go to **Settings → Pages**:
   - Under **Source**, choose **Deploy from a branch**.
   - Under **Branch**, select **main** and **/ (root)**.
   - Click **Save**.
4. Wait ~30–60 seconds. A green banner will show your site URL, like: `https://<your-username>.github.io/<repo-name>/`

5. On your Android phone, open that URL in **Chrome**:
   - You should see the game.
   - Tap the **⋮** menu → **Add to Home screen** → **Add**.

### Updating the game later
- Edit any file in GitHub → Commit. Refresh on your phone. If it looks cached, close the app and reopen (the service worker will update).

### Optional: Custom domain
- Add a `CNAME` file at the repo root with your domain (e.g., `batkings.example.com`), then set a CNAME record in DNS to `your-username.github.io`.
