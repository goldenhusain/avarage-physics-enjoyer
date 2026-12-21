# Avarage Physics enjoyer

A minimal, responsive personal physics website for Golden. It is a static site designed for GitHub Pages.

## What's included
- Home page and introduction
- Notes archive with subject filters
- Learning journey timeline
- Writing / ideas section
- Reading list and about section
- Mobile navigation
- No external libraries, trackers, or paid services

## Publish with GitHub Pages
1. Create a **public** GitHub repository (or use an existing public repository).
2. Upload the contents of this folder to the repository root. `index.html` must be at the root.
3. Open **Settings → Pages**.
4. Choose **Deploy from a branch**, branch `main`, folder `/ (root)`, then Save.
5. Wait for GitHub Pages to publish the site.

If using the existing repository `Tc-tc`, the website URL will be:
`https://golden-phym.github.io/Tc-tc/`

## Add a PDF note
1. Upload the PDF into the `notes/` folder in the repository.
2. Edit `notes.json` and add an entry like this:

```json
[
  {
    "title": "Geodesics and curvature",
    "category": "General Relativity",
    "description": "A set of worked notes on geodesics and curvature.",
    "file": "notes/geodesics-curvature.pdf"
  }
]
```

Allowed categories for the built-in filters:
- `General Relativity`
- `Quantum Field Theory`
- `Mathematical Physics`
- `Other`

Keep `notes.json` valid JSON (double quotes; no trailing comma). After committing changes, GitHub Pages updates the site automatically.

## Add a writing post
For now, add a post card manually in `index.html` inside `#writing`, or ask for a future version with a simple Markdown-based blog. This first release keeps the site lightweight and easy to maintain.

## Personal details to add later
- Contact email: intentionally not published until Golden provides the address.
- Affiliation: intentionally omitted.
- No private information should be placed in a public repository.

## Important
GitHub Pages is static hosting. There is no private admin login or direct upload dashboard in this version. PDFs uploaded to the public repository are public. Do not upload copyrighted books, private course material, personal records, or anything you do not have permission to share.


## Add learning resources
1. Open `resources.json` in the repository and edit it.
2. Add one object per subject. Each subject can contain multiple resources.
3. Commit the change; the Learning Resources section updates automatically.

Example:

```json
[
  {
    "subject": "General Relativity",
    "description": "Lectures and material for learning general relativity.",
    "items": [
      {
        "title": "Lecture playlist title",
        "type": "Lecture playlist",
        "source": "YouTube",
        "language": "English",
        "note": "A short note about what this playlist covers.",
        "url": "https://example.com"
      }
    ]
  }
]
```

Replace the example URL and details with real resources you have checked. Do not add a link unless you have verified that it works and are comfortable recommending it.
