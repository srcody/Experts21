# Experts21 web app

A React web app for talking to the Miami coffee shop expert team.

- **Sidebar.** Lists all 27 agents, grouped by area. Each entry shows the agent's first name, role, personality (voice) and model ("brain").
- **Chat window.** Talk to one expert. Each expert has already read its persona, instructions, preloaded skills, knowledge folder and research files.
- **Ask the whole team.** Elena, the orchestrator, frames your question and picks 1–6 experts, who answer in parallel. For big decisions, Max adds a red-team review. Elena then writes one combined answer.

The Claude API is called only from **Netlify Functions**. Your `ANTHROPIC_API_KEY` stays on Netlify's servers and never reaches the browser.

---

## Deploy to Netlify (step by step)

You need a GitHub account with this repository, a free Netlify account, and an Anthropic API key.

### 1. Get an Anthropic API key
1. Go to <https://console.anthropic.com/> and sign in.
2. Open **API Keys** and click **Create Key**. Copy the key (it starts with `sk-ant-`).
3. Under **Billing**, make sure the account has credits.

Keep the key private. Never commit it to the repository.

### 2. Create the Netlify project from GitHub
1. Go to <https://app.netlify.com/> and sign in. "Sign in with GitHub" is easiest.
2. Click **Add new project**, then **Import an existing project**. Older versions of the interface call it "Add new site".
3. Choose **GitHub**, authorize Netlify if asked, and pick the **`Experts21`** repository.
4. Set **Branch to deploy** to **`main`**.
5. Leave the build settings as they are. Netlify reads them from [`netlify.toml`](../netlify.toml) at the repository root:
   - Base directory: `web`
   - Build command: `npm run build`
   - Publish directory: `web/dist`
   - Functions directory: `web/netlify/functions`
6. Before clicking **Deploy**, look for **Add environment variables**. If it's there, add the key now:
   - Key: `ANTHROPIC_API_KEY`
   - Value: your key

   If you don't see that option, deploy now and add the key in step 3.
7. Click **Deploy**. The first build takes 1–2 minutes.

### 3. Add (or check) the API key
1. In the project, open **Project configuration**, then **Environment variables**. Older versions of the interface call it "Site configuration".
2. Click **Add a variable**, then **Add a single variable**:
   - **Key:** `ANTHROPIC_API_KEY`
   - **Value:** your key
   - Tick **Contains secret values** if it's offered.
   - Scopes must include **Functions**. "All scopes" is fine.
3. **Recommended:** add `ACCESS_CODE` with a passcode of your choice. Without it, **anyone who finds your URL can spend your API credits**. With it, the app asks for the code. Open **Access code** at the bottom of the sidebar and enter it once per browser.
4. Environment variable changes only apply to new deploys. Go to **Deploys**, click **Trigger deploy**, then **Deploy project**.

### 4. Use it
1. Open the site URL Netlify shows, for example `https://your-name.netlify.app`.
2. Click an agent and ask a question, or click **Ask the whole team**.

### 5. Updating the team
- The app reads the agents, skills, knowledge folders and research **at build time**.
- Netlify rebuilds automatically every time you push to `main`. That includes uploading a document to `knowledge/<agent>/` through GitHub's **Add file**, **Upload files**.
- New documents show up after that rebuild finishes. Watch the **Deploys** tab.

---

## Environment variables

| Variable | Required | Purpose |
|---|---|---|
| `ANTHROPIC_API_KEY` | **Yes** | Your Anthropic API key. Used only inside the Netlify Functions. |
| `ACCESS_CODE` | Recommended | Shared passcode. If set, every API request must send it in the `x-access-code` header; the app does this once you enter the code. |
| `MODEL_OPUS`, `MODEL_SONNET`, `MODEL_HAIKU` | No | Override the model ID for each brain tier. Defaults: `claude-opus-5-5`, `claude-sonnet-5-5`, `claude-haiku-5-5`. |

---

## How it works

```
Browser (React) ──POST /api/chat───────────▶ chat.ts             ──▶ Claude API (streamed)
                ──POST /api/team/plan──────▶ team-plan.ts        ──▶ Claude API (structured JSON plan)
                ──POST /api/team/synthesize▶ team-synthesize.ts  ──▶ Claude API (streamed)
```

### Build time
[`scripts/build-data.mjs`](scripts/build-data.mjs) reads these files:
- `.claude/agents/*.md` (persona, instructions, model, skills)
- `.claude/skills/*/SKILL.md`
- `knowledge/<agent>/` and `knowledge/shared/`
- the research in `docs/`
- `CLAUDE.md` (sidebar groups)

It writes two files:
- `src/generated/agents.json`: the metadata the browser shows (names, voices, models, knowledge file list).
- `netlify/generated/prompts.json`: the full system prompts. These are bundled into the functions only.

### Each expert call
1. The function looks up the agent's system prompt by ID. The browser cannot supply or change system prompts.
2. It calls Claude with the agent's brain:
   - Opus and Sonnet agents use effort `medium` and the server-side refusal fallback.
   - Haiku agents use effort `low`.
3. The system prompt is **prompt-cached**, so follow-up questions to the same expert are cheaper.

### Ask the whole team
1. `team-plan` asks Elena to choose experts. It returns validated JSON, and unknown agent IDs are dropped.
2. The browser calls `/api/chat` for each expert **in parallel**. Then it calls the red team, if Elena asked for it.
3. Finally `team-synthesize` streams Elena's combined memo.

Each step is a separate short function call. That's because Netlify stops a synchronous function after **60 seconds**.

### Storage
Conversations are kept in your browser's `localStorage`. Nothing is stored on the server.

---

## Limits and costs
- **Time limit.** Netlify ends a function after 60 seconds. Answers are capped at about 55 seconds, and the app notes it if an answer is cut off. If that happens, ask the expert to continue, or ask a narrower question.
- **No tools in the web app.** Agents can't browse the web, run code or save files here. They say so, and mark time-sensitive facts **[Verify]**. Use Claude Code in this repository for tool-using work.
- **Knowledge file formats.** Only text formats are loaded: `.md`, `.txt`, `.csv`, `.json`. Binary files such as `.doc`, `.docx` and `.pdf` are listed as "not loaded". Add a `.md` or `.txt` copy next to them.
- **Cost (estimate).** Each expert's system prompt is about 10–30k tokens. At Opus pricing ($4 per million input tokens), a first question to an Opus expert costs roughly $0.05–0.15, and cached follow-ups cost less. A whole-team question makes 3–9 calls, so roughly $0.30–$1.50. Check real usage in the Anthropic Console.

---

## Run locally (optional)
```bash
cd web
npm install
npm run build        # generates data, type-checks, builds the site
```
To run the site *with* the functions locally, use the Netlify CLI from the **repository root**, with your key in the environment:
```bash
npm install -g netlify-cli
export ANTHROPIC_API_KEY=sk-ant-...
netlify dev
```
`npm run dev` alone serves the UI only. The `/api/*` calls need `netlify dev` or a deployed site.

## Troubleshooting
| Symptom | Fix |
|---|---|
| "ANTHROPIC_API_KEY is not set" | Add the variable (step 3), then **trigger a new deploy**. |
| "The Anthropic API key was rejected" | The key is wrong or revoked. Create a new one in the Console. |
| "Access code required or incorrect" | Enter the code under **Access code** in the sidebar, or remove `ACCESS_CODE` in Netlify. |
| "Rate limited by the Claude API" | Wait a minute. Whole-team questions make several calls at once. |
| A new knowledge file doesn't appear | Check that the latest deploy finished, and that the file is `.md` or `.txt`. |
| Build fails with "advisory-orchestrator agent not found" | The repository's `.claude/agents/` folder is missing or renamed. The web app needs the team files. |
