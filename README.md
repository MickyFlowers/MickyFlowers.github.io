# Yuxi Chen Personal Homepage

Static personal homepage for GitHub Pages.

## Local Preview

```bash
python3 -m http.server 5173
```

Open `http://localhost:5173`.

## Edit Content

Most homepage content is in separate JSON files; you do not need to edit `index.html`.

- `data/profile.json`: name, portrait, intro paragraphs, and contact links
- `data/projects.json`: project and experience entries
- `data/awards.json`: awards and honors
- `data/cats.json`: Wawa's profile and recent photos
- `data/cv.json`: CV tab, PDF path, and rendered CV page images

To add a project or award:

1. Put the image in `assets/`, for example `assets/my-project.png`.
2. Open `data/projects.json` or `data/awards.json`.
3. Copy one existing item inside `items`.
4. Change:
   - `id`: unique lowercase id, such as `my-project`
   - `title`: displayed title
   - `date`: short date or venue
   - `meta`: author, team, or organization line
   - `description`: one-sentence summary
   - `image`: optional image path, such as `assets/my-project.png`
   - `imageAlt`: optional short image description

If an item should not show an image, omit `image` and `imageAlt`.

The visible tabs are generated from `data/projects.json`, `data/awards.json`, `data/cats.json`, and `data/cv.json`.

The Cat tab is generated from `data/cats.json`. Add new photos to `assets/`, then add entries to the `photos` list.

The CV tab displays rendered page images from `data/cv.json` and links to `assets/cv.pdf`. To update it, replace the PDF, regenerate the page images, and update `data/cv.json` if the page count changes.

```bash
find assets -maxdepth 1 -name 'cv-page-*.png' -delete
gs -q -dNOPAUSE -dBATCH -sDEVICE=pngalpha -r150 -sOutputFile=assets/cv-page-%d.png assets/cv.pdf
```

## Deployment

The site deploys through GitHub Actions using the official GitHub Pages artifact flow:

- `actions/configure-pages`
- `actions/upload-pages-artifact`
- `actions/deploy-pages`

Push to `main`, then set the repository Pages source to **GitHub Actions** if it is not already enabled.
