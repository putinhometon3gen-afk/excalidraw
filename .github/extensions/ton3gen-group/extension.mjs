// Extension: ton3gen-group
// Ton3GenGroup project canvas
//
// extension.json declares this canvas and its actions, so the canvas is listed
// without starting this process; the process starts when the canvas is first
// opened. This entry point registers the canvas from that same declaration, so
// the two cannot drift apart: declare the canvas's actions and input schemas in
// extension.json, and add a handler below for each declared action. To add
// another canvas, declare it in extension.json and register it with its own
// createCanvas call below; every declared canvas must be registered.
// extension.json accepts only the $schema, schemaVersion, version, initialization,
// tools, canvases, and commands fields; any other field turns on-demand loading
// off.
//
// This single-file skeleton is a starting point. For more complex canvases
// (multiple actions with non-trivial logic, shared state, a custom renderer,
// etc.) prefer splitting things out: move each action handler into its own
// function, extract `open`/`onClose` into helpers, and pull large units
// (renderer assets, schema definitions, shared utilities) into sibling files
// imported from this entry point. Keep extension.mjs focused on wiring.

import { createServer } from "node:http";
import { joinSession, createCanvas } from "@microsoft/copilot-sdk/extension";
import manifest from "./extension.json" with { type: "json" };

// One local HTTP server per open canvas instance. Each instance gets its own
// ephemeral port so multiple canvases (or multiple opens of the same canvas)
// don't collide. Replace this with your real renderer — point a static-file
// server, a Vite/Next dev server, or any framework you like at the same URL.
const servers = new Map();

function renderHtml(instanceId) {
    return `<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="theme-color" content="#2563eb" />
    <title>Ton3GenGroup</title>
    <style>
      :root {
        --status-bar-color: #2563eb;
        color-scheme: light dark;
      }
      * { box-sizing: border-box; }
      body {
        margin: 0;
        min-height: 100vh;
        background: var(--background-color-default, #f8fafc);
        color: var(--text-color-default, #0f172a);
        font-family: var(--font-sans, system-ui, sans-serif);
      }
      .shell {
        min-height: 100vh;
        display: grid;
        grid-template-columns: 240px 1fr;
      }
      aside {
        padding: 24px 18px;
        border-right: 1px solid var(--border-color-default, #e2e8f0);
        background: color-mix(in srgb, var(--background-color-default, #fff) 94%, #2563eb);
      }
      .brand {
        display: flex;
        align-items: center;
        gap: 10px;
        font-weight: 800;
        margin-bottom: 28px;
      }
      .logo {
        width: 38px;
        height: 38px;
        display: grid;
        place-items: center;
        border-radius: 12px;
        background: #2563eb;
        color: white;
        font-size: 14px;
      }
      nav { display: grid; gap: 6px; }
      nav button {
        border: 0;
        border-radius: 9px;
        padding: 10px 12px;
        text-align: left;
        background: transparent;
        color: inherit;
        cursor: pointer;
        font: inherit;
      }
      nav button.active {
        background: var(--color-primary-transparent, rgba(37, 99, 235, 0.12));
        color: #2563eb;
        font-weight: 700;
      }
      main { padding: 32px; }
      .header {
        display: flex;
        align-items: end;
        justify-content: space-between;
        gap: 16px;
        margin-bottom: 24px;
      }
      h1 { margin: 0 0 6px; font-size: 28px; }
      .muted { color: var(--text-color-muted, #64748b); }
      .avatar {
        width: 38px;
        height: 38px;
        border-radius: 50%;
        background: #0f172a;
        color: white;
        display: grid;
        place-items: center;
        font-size: 12px;
        font-weight: 700;
      }
      .grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 16px;
      }
      .card {
        border: 1px solid var(--border-color-default, #e2e8f0);
        border-radius: 14px;
        padding: 18px;
        background: var(--background-color-default, #fff);
      }
      .metric { font-size: 28px; font-weight: 800; margin-top: 12px; }
      .projects { grid-column: 1 / -1; }
      .project-list { display: grid; gap: 10px; margin-top: 14px; }
      .project {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 12px;
        padding: 12px;
        border-radius: 10px;
        background: color-mix(in srgb, var(--background-color-default, #fff) 92%, #64748b);
      }
      .project strong { display: block; margin-bottom: 3px; }
      .pill {
        border-radius: 999px;
        padding: 5px 9px;
        background: rgba(37, 99, 235, 0.12);
        color: #2563eb;
        font-size: 12px;
        font-weight: 700;
      }
      @media (max-width: 760px) {
        .shell { grid-template-columns: 1fr; }
        aside { border-right: 0; border-bottom: 1px solid var(--border-color-default, #e2e8f0); }
        nav { grid-template-columns: repeat(3, 1fr); }
        main { padding: 20px; }
        .grid { grid-template-columns: 1fr; }
        .projects { grid-column: auto; }
      }
    </style>
  </head>
  <body>
    <div class="shell">
      <aside>
        <div class="brand"><div class="logo">TG</div><span>Ton3GenGroup</span></div>
        <nav aria-label="Workspace">
          <button class="active">Overview</button>
          <button>Projects</button>
          <button>Team</button>
        </nav>
      </aside>
      <main>
        <div class="header">
          <div>
            <h1>Workspace overview</h1>
            <div class="muted">Ton3GenGroup project dashboard</div>
          </div>
          <div class="avatar" title="Ton3GenGroup">TG</div>
        </div>
        <div class="grid">
          <section class="card">
            <div class="muted">Active projects</div>
            <div class="metric">4</div>
          </section>
          <section class="card">
            <div class="muted">Team members</div>
            <div class="metric">12</div>
          </section>
          <section class="card">
            <div class="muted">Completed this week</div>
            <div class="metric">18</div>
          </section>
          <section class="card projects">
            <div style="display:flex;align-items:center;justify-content:space-between">
              <strong>Recent projects</strong>
              <span class="pill">This week</span>
            </div>
            <div class="project-list">
              <div class="project">
                <div><strong>Excalidraw workspace</strong><span class="muted">Design collaboration</span></div>
                <span class="pill">Active</span>
              </div>
              <div class="project">
                <div><strong>Canvas platform</strong><span class="muted">Extension framework</span></div>
                <span class="pill">In review</span>
              </div>
              <div class="project">
                <div><strong>Team operations</strong><span class="muted">Planning and delivery</span></div>
                <span class="pill">On track</span>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  </body>
</html>`;
}

async function startServer(instanceId) {
    const server = createServer((req, res) => {
        res.setHeader("Content-Type", "text/html; charset=utf-8");
        res.end(renderHtml(instanceId));
    });
    // Port 0 = let the OS pick a free ephemeral port. Bind to loopback only.
    await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
    const address = server.address();
    const port = typeof address === "object" && address ? address.port : 0;
    return { server, url: `http://127.0.0.1:${port}/` };
}

// One handler per action declared in extension.json, keyed by action name.
// Use `ctx.session` and `ctx.workingDirectory` inside canvas callbacks (open,
// action handlers, and onClose) rather than capturing a module-level variable
// from joinSession(), so callbacks stay safe during retained-canvas
// rehydration and reconnects.
const actionHandlers = {
    example_action: async (ctx) => {
        return { ok: true, instanceId: ctx.instanceId };
    },
};

const [declaration] = manifest.canvases;

await joinSession({
    canvases: { definitions: [
        createCanvas({
            ...declaration,
            actions: declaration.actions?.map((action) => {
                const handler = Object.hasOwn(actionHandlers, action.name)
                    ? actionHandlers[action.name]
                    : undefined;
                if (typeof handler !== "function") {
                    throw new Error(`No handler for action "${action.name}" declared in extension.json`);
                }
                return { ...action, handler };
            }),
            // Called when the agent or host opens the canvas. We boot a local
            // HTTP server on an ephemeral port and hand its URL back to the
            // host so it can render the canvas. Re-opens with the same
            // instanceId reuse the existing server. Use `ctx.session` to
            // interact with the session (for example `ctx.session.on(...)`).
            open: async (ctx) => {
                let entry = servers.get(ctx.instanceId);
                if (!entry) {
                    entry = await startServer(ctx.instanceId);
                    servers.set(ctx.instanceId, entry);
                }
                return {
                    title: declaration.displayName,
                    url: entry.url,
                };
            },
            // Tear the per-instance server down when the canvas is closed so
            // ports are not leaked across the lifetime of the extension.
            onClose: async (ctx) => {
                const entry = servers.get(ctx.instanceId);
                if (entry) {
                    servers.delete(ctx.instanceId);
                    await new Promise((resolve) => entry.server.close(() => resolve()));
                }
            },
        }),
    ] },
});
