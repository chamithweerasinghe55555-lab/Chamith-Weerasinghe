# Official Personal Website – Chamith Weerasinghe (CEO, CW Consultants)

Static website (HTML, CSS, JavaScript). No build step. Works on GitHub Pages.

## Folder structure

```
.
├── index.html
├── css/style.css
├── js/main.js
├── .nojekyll
└── statics/
    ├── images/
    │   ├── 1.png      Logo
    │   ├── 2.jpeg     Personal profile picture
    │   ├── 3.jpg      Banner poster
    │   ├── 4.jpeg     Management
    │   └── 5.jpeg … 19.jpeg   Success stories
    └── clips/
        └── clip.mp4   Small video clip
```

Copy your own files into `statics/images/` and `statics/clips/` using exactly these names.

## Deploy with GitHub Pages

1. Create a new repository on GitHub (for example `cw-consultants`).
2. Upload everything in this folder (keep the folder structure).
3. Go to **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then **Save**.
5. After a minute, the site is live at `https://<username>.github.io/<repository>/`.

For a custom domain such as www.cwconsultants.com, add it under **Settings → Pages → Custom domain** and point your DNS records as GitHub describes.

## Tips

- Keep each success-story image under about 300 KB for fast loading on mobile data.
- Keep `clip.mp4` small (H.264, under 10 MB). GitHub rejects single files over 100 MB.
- To change text, edit `index.html`. To change colours, edit the variables at the top of `css/style.css`.
