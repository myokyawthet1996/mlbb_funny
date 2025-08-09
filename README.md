# mlbb-funny-gen

MLBB Funny Video Generator (starter repo) — Next.js frontend + simple API stub.

This repository is prepared for quick push to **your GitHub** and deploy on **Vercel**.
It includes:
- A small Next.js UI (`pages/index.js`) with a *Generate Funny Video* button.
- An API route (`pages/api/generate.js`) that currently returns a sample video URL (`/sample_output.mp4`).
- `public/sounds/` and `public/templates/` folders (place your audio clips and template clips here).

IMPORTANT NOTES before deploy
1. **FFmpeg on Vercel:** Vercel Serverless functions typically do **not** include the `ffmpeg` binary. If you need server-side video rendering (ffmpeg), use a VPS / Render / Railway or a microservice that has ffmpeg installed, or integrate a third-party video API (e.g., Cloudinary, Zencoder, or Runway).
2. **Myanmar fonts & encoding:** The frontend uses `Noto Sans Myanmar` via Google Fonts; ensure files are saved in UTF-8.
3. To deploy quickly to Vercel:
   - Push this repo to your GitHub: `git remote add origin https://github.com/myokyawthet1996/mlbb-funny-gen.git`
   - Go to Vercel → New Project → import from GitHub → Deploy
4. After deploy, upload real `mp4` templates to `public/templates/` and `mp3` sounds to `public/sounds/`. Update `generate` API to stitch audio/video using an external ffmpeg service or move rendering to a server that has ffmpeg.

## Files included
- pages/index.js
- pages/api/generate.js
- public/sample_output.mp4 (placeholder text file -- replace with real mp4)
- public/sounds/ (place mp3)
- public/templates/ (place mp4 clips)

If you want, I can:
- provide a ready-made ffmpeg-capable Dockerfile + sample server for Render/VPS,
- or modify the API to call Cloudinary/third-party to do server-side composition.



## Docker + Railway
This repo includes a Dockerfile that installs `ffmpeg` so you can deploy on Railway using container deploy.
Railway will build the Docker image and run the container. The app listens on the PORT environment provided by Railway.
Note: Generated video files inside the container are ephemeral — for persistent hosting use S3 or Cloudinary.
