# Putting your prototype online

Your prototype currently runs on your computer (for example at `localhost:8080`). For the test lesson it must be reachable from a normal web address, so I can upload it to our website and open it from any browser.

**Goal: a single folder that contains your prototype as plain static files (HTML, CSS, JavaScript, images, fonts). No server needed.**

---

## 1. What I need from you

A folder named `firstname-lastname` (lowercase, no spaces, no accents), structured like this:

```
firstname-lastname/
├── index.html        <- REQUIRED, this is the page that opens
├── style.css         (optional, can be inside index.html)
├── script.js         (optional, can be inside index.html)
└── assets/           (images, fonts, sounds, data files)
```

Then **zip the folder** (`firstname-lastname.zip`) and send it to me.

### The rules (the whole thing in 8 lines)

1. `index.html` must be at the root of the folder.
2. It must work **without a running server**: no Node, Python, PHP, Flask, Express, database.
3. Every link to a file must be **relative**: `assets/logo.png` or `./script.js`.
   Never `/assets/logo.png` (leading slash) and never `C:\...` or `/Users/...`.
4. No `localhost` or `127.0.0.1` anywhere in the code. Search for it before sending.
5. **No API keys or passwords anywhere in the code.** Everything uploaded is public: anyone can open the page source and copy your key.
6. If your prototype talks to an AI (OpenAI, Claude, Gemini...), it cannot do it live from here. Use a **demo mode** with pre-written or recorded responses (see the prompt below).
7. Libraries (React, p5.js, Three.js...) must be either inside the folder or loaded from a CDN with a full `https://` link.
8. Total size under about 50 MB. Compress large images and videos.

---

## 2. Step by step

### Step 1: Understand what you have
Open your project folder and check which case you are in:

| Your project looks like... | What to do |
|---|---|
| Just `index.html` + css/js files, opened with Live Server or `python -m http.server` | You are almost done. Check the rules above. |
| A project with `package.json` using Vite, React, Next, Svelte, etc. | You need to **build** it (see the prompt). Upload the *output* folder (`dist/` or `build/` or `out/`), not the source. |
| A project with a backend (Express, Flask, `server.js`, `app.py`...) | The backend will not run on our website. Ask the AI to convert it to a front-end-only version with mock data. |
| It calls an AI API | Replace live calls with demo mode (pre-written responses). Remove the key. |

### Step 2: Ask your AI assistant to convert it
Open the AI tool you built the prototype with (Claude, ChatGPT, Cursor, Copilot...), give it access to your project (or paste the files), and send the **prompt in section 3**. Fill in the parts in `[brackets]`.

### Step 3: Test it the way I will see it
Do **not** only double-click `index.html`: some things (like loading data files or JavaScript modules) behave differently that way. Test with a plain static server, **from inside the final folder**:

```
npx serve .
```
or
```
python3 -m http.server 8000
```
then open the address it prints. Everything must work with no other server running. Also stop your original dev server (`localhost:8080`) before testing, so you are sure you are not still using it.

Extra check: open the page, right click > Inspect > Console and Network tabs. There must be no red errors and no failed (red) file requests.

### Step 4: Send it
Zip the folder and send it to me. Include a one-line description of what the prototype does and, if needed, how to use it (for example "click the microphone to start").

---

## 3. The prompt to give your AI

Copy everything in the box, fill in the `[brackets]`, and send it.

````
I have a prototype made in code that currently runs locally (at http://localhost:[PORT]). I need to publish it on a simple static web host where I can only upload files (HTML, CSS, JS, images). There is NO server: no Node, no Python, no PHP, no database, no environment variables.

Please convert my project into a fully static, self-contained version, and:

1. Create a final folder named "[firstname-lastname]" with an index.html at its root, plus any css, js and assets folders it needs.
2. Make every file path RELATIVE (e.g. "assets/img.png" or "./script.js"). No paths starting with "/", no absolute paths from my computer, no "localhost" or "127.0.0.1" anywhere.
3. If the project uses a build tool (Vite, Webpack, Parcel, Next.js, Create React App, etc.):
   - configure it for static output with relative paths (for Vite: base: "./"; for Next.js: output: "export" with relative asset handling; for CRA: "homepage": ".")
   - give me the exact commands to build it
   - tell me which output folder to upload (dist, build or out) and make sure it works when opened from a subfolder such as https://example.com/prototypes/[firstname-lastname]/
   - if it uses client-side routing, switch to hash routing (#/page) so it works without server rewrites
4. If the project has a backend (server code, API routes, database), remove the need for it: move the logic to the browser or replace the server responses with realistic mock data stored in a local JSON file or inside the JS.
5. If the project calls an AI API (OpenAI, Anthropic, Google, etc.):
   - REMOVE any API key from the code completely. The code will be public.
   - Replace live calls with a "demo mode": a set of pre-written, realistic responses that show the same interaction (including typing/loading effects if my design has them).
   - Keep the code that would make the real call in a clearly marked, disabled section, with a comment saying a server is needed to use it safely.
6. Do not rely on anything installed only on my computer. Libraries must either be copied into the folder or loaded from a CDN with a full https:// URL (cdn.jsdelivr.net or cdnjs.cloudflare.com).
7. Keep the design and behaviour of the prototype exactly the same. Do not redesign or remove features unless they cannot work without a server; if so, tell me which ones and what you replaced them with.
8. Keep it small: compress or resize heavy images, aim for under 50 MB total.
9. At the end:
   - show me the final folder structure
   - give me the exact command to test it locally with a static server (npx serve . or python3 -m http.server)
   - list anything that behaves differently from the localhost version
   - run a final checklist: no localhost, no absolute paths, no API keys or secrets, index.html at root, no console errors

If something is unclear or cannot be made static, ask me before changing things.
````

---

## 4. Common problems

| Problem | Cause / fix |
|---|---|
| Blank page, console says `Failed to load resource` | Wrong path. Probably `/assets/...` instead of `assets/...`, or Vite/React without relative base. |
| Images or fonts missing | File names are case sensitive online: `Logo.PNG` is not `logo.png`. Avoid spaces in file names. |
| `CORS` or `fetch` errors when opening by double click | Test with `npx serve .` instead (see Step 3). |
| Page works for you, not for me | You still had your dev server running, or the code still points to `localhost`. |
| Navigating to another page gives "404" | Client side routing. Use hash routing (`#/about`). |
| The AI chat part does not answer | Expected: live API calls cannot work. Use demo mode. |
| Microphone, camera or location do not work | These only work on secure `https://` pages. Tell me, it should be fine on our site, but not when opened as a file. |
