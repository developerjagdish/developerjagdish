`>_` Jagdish Prasad
```js
console.log(`
█████  ████▖  Agentic AI Engineer
   ██  ██ ██  Full-Stack Developer
   ██  ████▘
█  ██  ██     Built for the AI era
▝███▘  ██     Always learning
`);
```
Portfolio · LinkedIn · X · Email
I build AI agents, developer tools, and full-stack products. I decide which tools an agent can call, what evidence it should return, and when to hand a decision back to a person.
> **What would I do differently if I built this today?**
>
> That question keeps me learning. I try new models and techniques on familiar problems, compare the results, and rethink the habits that slow me down.
`agents.js` · How I build
One agent writes a patch. Another writes tests from the same brief without seeing the patch. If the checks pass, I review the code before merging.
```js
async function propose(brief, tools) {
  const [patch, tests] =
    await Promise.all([
      tools.build(brief),
      tools.writeTests(brief),
    ]);

  const report = await tools.check(
    patch,
    tests,
  );

  return {
    next: report.ok ? "review" : "revise",
    patch, tests, report,
  };
}
```
<details>
<summary><strong>Try it</strong> · Run a local example with Node.js</summary>
Paste this below `propose` in `agents.js` and run `node agents.js`. This example uses a sample patch and tests in place of live model calls. It runs locally without API keys.
```js
const { isDeepStrictEqual: equal } =
  require("node:util");

const tools = {
  build: () => ids => [...new Set(ids)],
  writeTests: () => [
    [[3, 1, 3], [3, 1]],
    [[0, 0, 2], [0, 2]],
    [[], []],
  ],
  check: (run, cases) => ({
    ok: cases.length > 0 && cases.every(
      ([input, want]) =>
        equal(run(input), want)
    ),
  }),
};

const brief = "Deduplicate IDs in order";
propose(brief, tools).then(({ next }) => {
  console.log(next);
});
```
The example prints `review`. Replace `[...new Set(ids)]` with `ids` to keep the duplicates and see `revise`.
</details>
`use-cases/` · What I build
<details>
<summary><code>debug</code> &nbsp; Why did one click send two invites?</summary>
A coding agent traces the request from the button to the email service. A second agent simulates retries and double-clicks. I check that the fix still lets someone deliberately resend an invite.
</details>
<details>
<summary><code>research</code> &nbsp; Which API fits our product?</summary>
A research agent checks provider documentation against the budget, expected traffic, and required features. It cites the limits behind its recommendation and flags claims worth testing in a prototype.
</details>
<details>
<summary><code>data</code> &nbsp; Where are signups dropping off?</summary>
An agent runs read-only queries to compare each signup step by device and app version. It checks for missing tracking events and returns the queries so I can reproduce its findings.
</details>
<details>
<summary><code>support</code> &nbsp; Can I move my delivery to Friday?</summary>
If several orders match, the agent asks the customer to pick one. It finds an available slot, shows any fee, and waits for confirmation before changing the booking.
</details>
<details>
<summary><code>AI automation</code> &nbsp; Can feedback become issue drafts?</summary>
An n8n workflow collects feedback from forms and email. AI groups related requests and drafts a ticket with links to the source messages. A reviewer can approve the draft or attach it to an existing issue.
</details>
`stack.yml` · Tech stack
```yaml
ai:
  vibe_coding: [Google Antigravity, Codex]
  assistants: [Claude, ChatGPT]
  automation: [n8n, webhooks, REST APIs]

full_stack:
  mern: [MongoDB, Express.js, React, Node.js]
  languages: [JavaScript, Python, PHP]
  ui: [Next.js, Tailwind CSS]
  data: [PostgreSQL, Supabase]
  tools: [Git, GitHub, Nginx]
```
`now.md` · Current focus
Tool access — Exploring the Model Context Protocol (MCP) and separating read access from permission to change data.
Agent evaluation — Comparing how models handle missing context, conflicting sources, and failed tool calls.
Reusable skills — Turning lessons from each experiment into instructions and test cases for the next project.
---
Open to freelance work and collaborations. Tell me what you’re building →
