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
- `data/experience.json`: compact internship and competition list
- `data/projects.json`: project entries
- `data/awards.json`: awards and honors
- `data/cats.json`: Wawa's one-paragraph profile and gallery page size

To add a project or award:

1. Put the image in `assets/`, for example `assets/my-project.png` or `assets/my-demo.gif`.
2. Open `data/projects.json` or `data/awards.json`.
3. Copy one existing item inside `items`.
4. Change:
   - `id`: unique lowercase id, such as `my-project`
   - `title`: displayed title
   - `date`: short date or venue
   - `meta`: author, team, or organization line
   - `description`: one-sentence summary
   - `descriptionLinks`: optional inline links for specific words inside `description`
   - `image`: optional image path, such as `assets/my-project.png` or `assets/my-demo.gif`
   - `imageAlt`: optional short image description

If an item should not show an image, omit `image` and `imageAlt`.

To link specific words inside a project or award description, add `descriptionLinks` after `description`:

```json
"description": "Worked with Professor Rong Xiong on robot manipulation.",
"descriptionLinks": [
  {
    "text": "Professor Rong Xiong",
    "url": "https://example.com"
  }
]
```

To link specific words inside the self-introduction, add `paragraphLinks` in `data/profile.json`:

```json
"paragraphLinks": [
  {
    "text": "Professor Rong Xiong",
    "url": "https://example.com"
  }
]
```

The `text` value must exactly match the visible text in the paragraph or description.

The visible tabs are generated from `data/experience.json`, `data/projects.json`, `data/awards.json`, and `data/cats.json`.

The Cat tab intro is generated from `data/cats.json`. For Wawa's gallery, put supported image files (`.avif`, `.gif`, `.jpeg`, `.jpg`, `.png`, or `.webp`) in `assets/cats/`, then run:

```bash
node scripts/generate-cat-gallery.mjs
```

This updates `data/cat-photos.json`. GitHub Actions runs the same command during deployment, so newly pushed files in `assets/cats/` are picked up automatically.

## Deployment

The site deploys through GitHub Actions using the official GitHub Pages artifact flow:

- `actions/configure-pages`
- `actions/upload-pages-artifact`
- `actions/deploy-pages`

Push to `main`, then set the repository Pages source to **GitHub Actions** if it is not already enabled.
