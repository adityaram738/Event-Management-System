# Event Management System — Frontend starter

This is the first frontend deliverable: a responsive homepage built with HTML, CSS, JavaScript and Bootstrap 5.

## Included files

- `templates/index.html` — homepage structure and sample event cards
- `static/css/style.css` — responsive styling
- `static/js/main.js` — event search and category filtering

## Preview the page without Flask

1. Open a terminal in the project root.
2. Run:

   ```bash
   python -m http.server 5500
   ```

3. Open `http://localhost:5500/templates/index.html` in your browser.

The Bootstrap stylesheet/script and Google Fonts use CDNs, so an internet connection is needed for those assets.

## Flask integration

The page is placed under `templates/` and assets under `static/` for the planned Flask application. The backend teammate can render it from a route using `render_template('index.html')`.

The current event cards are sample frontend content. During integration, replace them with a Jinja loop over event records returned from MySQL. The login, signup and event-detail links are proposed routes and must be aligned with the backend teammate's actual Flask routes.

## Git workflow

From the shared repository root, create or switch to your frontend branch, then copy these files into the matching folders:

```bash
git switch -c frontend
git add templates/index.html static/css/style.css static/js/main.js README_FRONTEND.md
git commit -m "Build responsive event management homepage"
git push -u origin frontend
```

If the `frontend` branch already exists, use `git switch frontend` instead of creating it again.

## Before merging

Coordinate with the backend teammate on the route paths and with the database teammate on the event field names (for example, event name, date, venue and description). Do not overwrite teammates' files such as `app.py` or `database/schema.sql`.
