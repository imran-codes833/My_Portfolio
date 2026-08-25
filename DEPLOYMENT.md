# Public Deployment

This project is prepared for a full-stack Render deployment. The Docker build compiles the React/Vite frontend, copies `frontend/dist` into the image, and runs Django with Gunicorn.

## Deploy On Render

1. Push this folder to a GitHub repository.
2. Open Render and choose **New > Blueprint**.
3. Connect the GitHub repository that contains this project.
4. Render will read `render.yaml` and create:
   - `imran-portfolio` web service
   - `imran-portfolio-db` Postgres database
5. Apply the blueprint and wait for the deploy to finish.

After deployment, the site will be available at the Render URL, usually:

```text
https://imran-portfolio.onrender.com
```

## Important Notes

- The free Render web service can sleep after inactivity, so the first page load can be slow.
- The free Render Postgres database expires after 30 days. Upgrade the database for permanent saved contact messages.
- Free Render web services cannot send SMTP email on ports `25`, `465`, or `587`, so Gmail SMTP contact emails need a paid service or an HTTPS email API provider.
- For a custom domain, add the domain to Render and add it to `DJANGO_ALLOWED_HOSTS`, for example:

```text
.onrender.com,yourdomain.com,www.yourdomain.com
```
