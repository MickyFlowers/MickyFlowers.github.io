# Yuxi Chen Personal Homepage

Static personal homepage for GitHub Pages.

## Local Preview

```bash
python3 -m http.server 5173
```

Open `http://localhost:5173`.

## Edit Content

Most homepage content is in `data/site.json`; you do not need to edit `index.html`.

To add a project or award:

1. Put the image in `assets/`, for example `assets/my-project.png`.
2. Open `data/site.json`.
3. Copy one existing item inside `projects.items` or `awards.items`.
4. Change:
   - `id`: unique lowercase id, such as `my-project`
   - `title`: displayed title
   - `date`: short date or venue
   - `meta`: author, team, or organization line
   - `description`: one-sentence summary
   - `image`: optional image path, such as `assets/my-project.png`
   - `imageAlt`: optional short image description

If an item should not show an image, omit `image` and `imageAlt`.

The current visible tabs are generated from the top-level `sections` list in `data/site.json`.

The CV tab previews `assets/cv.pdf`. To update it, replace that PDF file or change the `pdf` path in `data/site.json`.

## Deployment

The site deploys through GitHub Actions using the official GitHub Pages artifact flow:

- `actions/configure-pages`
- `actions/upload-pages-artifact`
- `actions/deploy-pages`

Push to `main`, then set the repository Pages source to **GitHub Actions** if it is not already enabled.
