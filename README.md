# Crypt SMP website

A responsive, static website for Crypt SMP. It is designed for GitHub Pages and a custom domain.

## Files
- `index.html` — page structure and content
- `style.css` — responsive styling
- `script.js` — copy-address button and mobile navigation
- `CNAME` — GitHub Pages custom domain (`crypt.us.mw`)

## Before publishing
The Minecraft address shown (`play.crypt.us.mw`) is provisional. It will not work until the Aternos custom-domain setup and DNS delegation are completed. The Bedrock port is intentionally marked as unconfirmed. Update these details in `index.html` when you have the final connection information.

The feature descriptions are based on the requested feature list. Edit them if any feature is not yet available on the server.

## Publish with GitHub Pages
1. Create a **public** GitHub repository named `crypt-server-website` under `siz-y`.
2. Upload all files from this folder to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, then Save.
5. In **Custom domain**, enter `crypt.us.mw` and Save. GitHub may create/update the `CNAME` file.
6. In S.EUS DNS, add the four GitHub Pages A records below for host `@`:
   - `185.199.108.153`
   - `185.199.109.153`
   - `185.199.110.153`
   - `185.199.111.153`
7. Remove conflicting A records for `@` only if they point somewhere else and are not needed. Do not change the domain's nameservers or delete unrelated records.
8. Wait for DNS propagation. Back in GitHub Pages, enable **Enforce HTTPS** when it becomes available.

GitHub's official documentation: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site

## Updating content
Edit `index.html` in GitHub. The server address is in the element with `id="server-address"`. The Java and Bedrock notes are in the join panel.
