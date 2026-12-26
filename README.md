# Portfolio — Manas Jain

A self-contained static site. No build step, no dependencies, no framework.
Copy this folder to any machine and it works: edit, preview, deploy.

```
Portfolio/
├─ index.html            the page structure
├─ content/data.js       ← YOUR CONTENT LIVES HERE. This is the only file
│                          you normally need to touch.
├─ assets/css/style.css  the design
├─ assets/js/main.js     renders the page from data.js
├─ assets/img/           favicon and any images
├─ serve.ps1 / serve.sh  local preview
└─ deploy.ps1 / deploy.sh publish to GitHub Pages
```

## Update your portfolio

1. Open `content/data.js` in any editor.
2. Change the text. The structure is commented — add a project by copying an
   existing block in `work:` and editing it.
3. Preview, then deploy.

Nothing else needs changing. The page builds itself from that file.

## Preview locally

**Windows:** right-click `serve.ps1` → Run with PowerShell
**Mac / Linux:** `./serve.sh`

Then open http://localhost:8000. (You can also just double-click `index.html`,
but a local server matches how the live site behaves.)

## Publish — first time

Repository: **https://github.com/manasjain206/Portfolio**
Live URL: **https://manasjain206.github.io/Portfolio/**

1. Run the deploy script (it already knows the repository URL — just press Enter):
   - **Windows:** right-click `deploy.ps1` → Run with PowerShell
   - **Mac / Linux:** `./deploy.sh`
   Sign in to GitHub if it asks. A browser window or a username/token prompt
   is normal the first time; git remembers it afterwards.
2. On GitHub: **Settings → Pages → Build and deployment**.
   Source = *Deploy from a branch*, Branch = `main`, Folder = `/ (root)`. Save.
3. Live at https://manasjain206.github.io/Portfolio/ within a minute or two.

Want the shorter address `https://manasjain206.github.io` instead? Create a
second repository named exactly `manasjain206.github.io` and point the deploy
script at it (delete the `.git` folder here, run deploy again, paste that URL).

## Publish — every time after that

Run the deploy script again and give it a short message when prompted.
That's it: commit and push in one step, live in under a minute.

## Moving to another machine

Copy the whole folder, or clone the repo:

```
git clone https://github.com/manasjain206/Portfolio.git
```

The git history, the remote and the deploy scripts travel with the folder.
Nothing is installed globally and nothing depends on this machine.

**Requirements on a new machine:** git (for deploying) and, for the preview
server, Python 3 or Node — both scripts detect whichever you have.

## Custom domain (optional, later)

Buy a domain, then put a file named `CNAME` in this folder containing just the
domain (e.g. `manasjain.dev`), set the DNS records GitHub lists under
Settings → Pages, and deploy. GitHub Pages serves it free with HTTPS.

## A note on content

`content/data.js` currently names your employer and internal project names,
figures and systems. That was a deliberate choice. Before the site is public,
check it against your employer's confidentiality rules — you can soften any
line to a general form ("a medical-device company", "100+ hospitals") by
editing that one file.
