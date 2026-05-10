# Yuxi Chen Personal Homepage

Static personal homepage for GitHub Pages.

## Local Preview

```bash
python3 -m http.server 5173
```

Open `http://localhost:5173`.

## Deployment

The site deploys through GitHub Actions using the official GitHub Pages artifact flow:

- `actions/configure-pages`
- `actions/upload-pages-artifact`
- `actions/deploy-pages`

Push to `main`, then set the repository Pages source to **GitHub Actions** if it is not already enabled.
