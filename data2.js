CH.push(
{id:7, t:"Synchronisation, Waits & Async Operations", p:3,
 en:"Playwright waits for you: actions wait for actionability, assertions retry. Your job is to wait for the right *condition* (a response, an element state, a URL) — never for a fixed time.",
 te:"Playwright తనంతట తానే wait చేస్తుంది. మనం fixed time (sleep) కాదు, సరైన condition (element, response, URL) కోసం wait చేయాలి.",
 flow:["page.click(button)","Element attached?","Visible?","Stable (not animating)?","Enabled & receives events?","Click ✓ (else retry until timeout)"],
 flowTe:"ఈ 5 checks pass అయ్యే వరకు Playwright retry చేస్తుంది — దీన్నే auto-waiting అంటారు.",
 table:{h:["Wait","Waits for","Use?"],r:[["Auto-wait (actions)","actionability checks","always, built in"],["Web-first assertions","condition true","main tool"],["locator.waitFor()","attached / visible / hidden / detached","when no assertion fits"],["waitForURL()","navigation to URL","after redirects"],["waitForResponse()","a network response","after API-driven UI"],["waitForLoadState()","load / domcontentloaded / networkidle","new tabs; networkidle discouraged"],["waitForTimeout()","fixed time","debugging only"]]},
 qs:[
 {r:"03.3", q:"What is auto-waiting in Playwright, and how does it work?",
  a:"Before every action Playwright runs **actionability checks** and retries until they pass or the action timeout ends: element is attached to the DOM, visible, stable (not animating), enabled, and receives events (not covered by another element). `fill` also checks editable. So you don't write explicit waits before clicks.",
  te:"Click చేసే ముందు element DOM లో ఉందా, కనిపిస్తుందా, కదలట్లేదా, enable ఉందా, ఇంకో element దాన్ని కప్పట్లేదా — check చేసి, ready అయ్యాకే click చేస్తుంది.",
  fu:"What happens if a modal overlay covers the button? (it waits; then times out with 'element intercepts pointer events')"},
 {r:"03.4", q:"What are the different waiting mechanisms available in Playwright?",
  a:"1) Auto-wait in actions. 2) Web-first assertions (`await expect…`). 3) `locator.waitFor({ state })`. 4) `page.waitForURL()`. 5) `page.waitForResponse()` / `waitForRequest()`. 6) `page.waitForEvent()` (popup, download, dialog). 7) `page.waitForLoadState()`. 8) `page.waitForFunction()` for custom JS conditions. 9) `waitForTimeout()` — fixed sleep, avoid. Timeouts: test (30 s), expect (5 s), action/navigation (configurable).",
  te:"చాలా రకాల waits ఉన్నాయి — కానీ ముందు assertions, events, URL, response waits వాడండి. waitForTimeout చివరి option (debug కి మాత్రమే).",
  code:`const respPromise = page.waitForResponse(r => r.url().includes('/api/orders') && r.status() === 200);
await page.getByRole('button', { name: 'Place order' }).click();
await respPromise;
await page.waitForURL('**/checkout-complete.html');`},
 {r:"03.5", q:"What is the difference between waitForSelector(), waitForLoadState() and waitForTimeout()?",
  a:"`waitForSelector(sel)` (older API; today `locator.waitFor()`) waits for an element to reach a state. `waitForLoadState('load' | 'domcontentloaded' | 'networkidle')` waits for the page's load milestone — useful on a new tab; `networkidle` is discouraged for modern apps. `waitForTimeout(ms)` just sleeps a fixed time — makes tests slow and still flaky; use only while debugging.",
  te:"waitForSelector = element కోసం. waitForLoadState = page load stage కోసం. waitForTimeout = గుడ్డిగా కొంత సమయం ఆగడం — వాడకూడదు.",
  code:`await page.locator('.spinner').waitFor({ state: 'hidden' });
await newTab.waitForLoadState('domcontentloaded');
await page.waitForTimeout(2000); // ❌ avoid in real tests`},
 {r:"03.6", q:"How do you handle dynamically loaded web elements in Playwright?",
  a:"Wait on the condition the user waits for: assert the element appears (`toBeVisible`), wait for the spinner to disappear, wait for the API response that fills the list, or `toHaveCount(n)` for lists. For infinite scroll, scroll and assert the count grows.",
  te:"Element late గా load అయితే — కనిపించే వరకు assertion, spinner పోయే వరకు wait, లేదా data తెచ్చే API response కోసం wait.",
  code:`await page.getByRole('button', { name: 'Load more' }).click();
await expect(page.locator('.product-card')).toHaveCount(20);
await expect(page.locator('.spinner')).toBeHidden();`},
 {r:"03.7", q:"How do you handle asynchronous operations in Playwright scripts?",
  a:"Every Playwright call returns a Promise, so you `await` each one in order. For things that happen together (click + wait for a response/event) create the wait Promise first, then act, then await it. Use `Promise.all` only for independent work. Never forget `await` — a missing one lets the test move on early and causes random failures (the `@typescript-eslint/no-floating-promises` lint rule catches this).",
  te:"ప్రతి Playwright method Promise ఇస్తుంది — await తప్పనిసరి. Event/response కి ముందు wait promise create చేసి, తర్వాత action చేసి, తర్వాత await చేయండి."},
 {r:"03.8", q:"Do you always need to use async and await in Playwright? Can you write scripts without them?",
  a:"In JS/TS, yes in practice: the API is Promise-based. Technically you could chain `.then()`, but code becomes unreadable and error-prone. (Playwright for Python and Java offers synchronous APIs, which is why the question exists.) Pure non-Playwright helper functions (string formatting) don't need async.",
  te:"JS/TS లో Playwright async — await లేకుండా .then() chain రాయవచ్చు కానీ చదవడం కష్టం. Python/Java లో sync API ఉంది."},
 {r:"03.9", q:"Why can't you use await outside an async function, and why doesn't declaring a function as async automatically make every operation awaitable?",
  a:"`await` pauses an async function and only has meaning inside one (or at the top level of an ES module). Marking a function `async` only makes it **return a Promise** and allows `await` inside — it does not wait for anything by itself. Each async call inside still needs its own `await`; otherwise it runs in the background and the function continues immediately.",
  te:"await ని async function లోపల మాత్రమే వాడాలి. Function కి async పెట్టినంత మాత్రాన లోపల ఉన్న ప్రతి call కోసం wait చేయదు — ప్రతి దానికి await రాయాలి.",
  code:`async function login(page) {
  page.goto('/');            // ❌ not awaited: runs in background
  await page.getByPlaceholder('Username').fill('standard_user'); // may run before goto finishes
}
async function loginFixed(page) {
  await page.goto('/');      // ✅
  await page.getByPlaceholder('Username').fill('standard_user');
}`}
 ],
 prac:["Replace every waitForTimeout in an old test with a proper wait.","Wait for an API response after clicking a button and assert its status.","Wait for a spinner to be hidden, then assert the table row count.","Remove one await on purpose, run the test, read the error.","Explain the 5 actionability checks in Telugu."],
 rev:["5 actionability checks","Assertions retry 5 s","Wait promise before action","waitForTimeout = debug only","networkidle discouraged","async returns a Promise; await each call"]
},

{id:8, t:"Playwright Test Runner, Fixtures & Hooks", p:3,
 en:"@playwright/test is the runner: it finds spec files, gives each test fixtures (page, context, browser, request), runs hooks, retries, parallelises and reports. Most behaviour is configured in playwright.config.ts.",
 te:"Test runner = tests ని వెతికి, run చేసి, report ఇచ్చే engine. Fixtures = ప్రతి test కి కావలసిన setup (page, login) ready గా ఇచ్చేవి.",
 flow:["Read playwright.config.ts","Collect spec files","Start workers","beforeAll → (beforeEach → test → afterEach) → afterAll","Fixtures set up / torn down","Reporters write HTML / Allure"],
 flowTe:"Config చదివి → files collect చేసి → workers లో hooks + tests run చేసి → report ఇస్తుంది.",
 table:{h:["Hook","Runs","Typical use"],r:[["beforeAll","once per worker per file/describe","seed data via API"],["beforeEach","before every test","goto page, login"],["afterEach","after every test","cleanup, extra logs"],["afterAll","once at the end","delete seeded data"]]},
 qs:[
 {r:"03.10", q:"What is the Playwright Test Runner, and what are its key features?",
  a:"`@playwright/test` is Playwright's own runner. Features: test discovery, fixtures, hooks, `test.describe` grouping, parallel workers, sharding, retries, projects (browsers/devices/envs), tags and `--grep`, annotations (skip, fixme, slow, fail), web-first assertions, reporters (list, html, junit, json, allure), traces/screenshots/videos, UI mode and `--debug`.",
  te:"Separate runner (Jest/Mocha) అవసరం లేదు — fixtures, hooks, parallel, retries, reports అన్నీ built-in."},
 {r:"03.11", q:"What are fixtures in Playwright, and how do they work?",
  a:"A fixture is a named, reusable setup that a test requests by name in its argument (`async ({ page }) => …`). The runner creates only the fixtures a test asks for, runs the setup before the test, gives the value, and runs teardown after `use()`. Fixtures are isolated per test by default and can depend on other fixtures.",
  te:"Fixture = test కి కావలసిన object (page, logged-in page) ని setup చేసి ఇవ్వడం, test అయ్యాక clean చేయడం. Test argument లో పేరు రాస్తే చాలు.",
  code:`import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

type Fixtures = { loginPage: LoginPage };
export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => {
    const lp = new LoginPage(page);
    await lp.goto();
    await use(lp);          // test runs here
    // teardown after use()
  },
});
test('login', async ({ loginPage }) => { await loginPage.login('standard_user', 'secret_sauce'); });`},
 {r:"03.12", q:"What are the different types of fixtures available in Playwright?",
  a:"**Built-in test-scoped:** `page`, `context`, `request`. **Built-in worker-scoped:** `browser`, `browserName`. **Options fixtures** set from config (`baseURL`, `viewport`, `storageState`…). **Custom fixtures** via `test.extend` — test-scoped (default) or worker-scoped (`{ scope: 'worker' }`), and `{ auto: true }` fixtures that run for every test without being requested.",
  te:"Built-in (page, context, browser, request), config options, మనం రాసే custom fixtures — test scope లేదా worker scope, auto fixtures."},
 {r:"03.13", q:"What is the difference between test.beforeEach(), test.afterEach(), test.beforeAll() and test.afterAll()?",
  a:"`beforeEach`/`afterEach` run around **every** test and can use `page`. `beforeAll`/`afterAll` run **once per worker** for the file or describe block, and can't use the test-scoped `page` (use `browser` or `request`). Note: with parallel workers, `beforeAll` runs once in each worker, not once globally — for one-time global setup use a setup project or `globalSetup`.",
  te:"Each = ప్రతి test ముందు/తర్వాత. All = worker కి ఒకసారి. Parallel లో beforeAll ప్రతి worker లో run అవుతుంది — global setup కి setup project వాడండి.",
  code:`test.beforeAll(async ({ request }) => { await request.post('/api/seed'); });
test.beforeEach(async ({ page }) => { await page.goto('/'); });
test.afterEach(async ({ page }, testInfo) => {
  if (testInfo.status !== testInfo.expectedStatus) console.log('Failed on', page.url());
});
test.afterAll(async ({ request }) => { await request.delete('/api/seed'); });`},
 {r:"03.14", q:"What is the difference between test.describe(), test() and test.step()?",
  a:"`test.describe()` groups tests (shared hooks, config like mode or tags). `test()` is one test case — the unit that passes or fails. `test.step()` is a named section inside a test that shows up in reports and traces, making long flows readable.",
  te:"describe = tests group. test = ఒక test case. step = ఒక test లోపల పేరు ఉన్న భాగం — report లో step-by-step కనిపిస్తుంది.",
  code:`test.describe('Checkout', () => {
  test('guest checkout', async ({ page }) => {
    await test.step('Add item', async () => { /* … */ });
    await test.step('Fill address', async () => { /* … */ });
    await test.step('Place order', async () => { /* … */ });
  });
});`},
 {r:"03.15", q:"How do you configure the Playwright test runner using playwright.config.js or playwright.config.ts?",
  a:"Export `defineConfig({...})`. Top level: `testDir`, `timeout`, `expect.timeout`, `fullyParallel`, `workers`, `retries`, `forbidOnly`, `reporter`, `globalSetup`. `use`: shared options for every test (baseURL, headless, viewport, trace, screenshot, video). `projects`: per browser/device/env overrides.",
  te:"Config file లో — test folder, timeouts, parallel, retries, reports, use (baseURL, trace), projects (browsers).",
  code:`import { defineConfig, devices } from '@playwright/test';
export default defineConfig({
  testDir: './tests',
  timeout: 30_000,
  expect: { timeout: 5_000 },
  fullyParallel: true,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 4 : undefined,
  reporter: [['html'], ['allure-playwright']],
  use: {
    baseURL: process.env.BASE_URL || 'https://www.saucedemo.com',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});`},
 {r:"03.16", q:"How do you pass configuration values such as baseURL, timeout, retries and browser settings?",
  a:"In `playwright.config.ts` (`use.baseURL`, `timeout`, `retries`, `use.headless`, `use.viewport`, `projects`). Override from env vars (`process.env.BASE_URL`, loaded with dotenv), from the CLI (`--retries=2`, `--workers=4`, `--project=firefox`, `--headed`, `--timeout=60000`), per file (`test.use({ viewport: … })`) or per test (`test.setTimeout(60_000)`, `test.slow()`).",
  te:"Config లో default values; env variables, CLI flags, test.use() తో override చేయవచ్చు."},
 {r:"03.17", q:"How do you configure screenshots to be captured automatically when a test fails? (also 04.9)",
  a:"`use: { screenshot: 'only-on-failure' }` (options: off, on, only-on-failure). Screenshots attach to the HTML report and `test-results/`. Manual: `await page.screenshot({ path, fullPage: true })` or `testInfo.attach()`.",
  te:"Config లో screenshot: 'only-on-failure' పెడితే fail అయిన test కి screenshot automatic గా report లో వస్తుంది."},
 {r:"03.18", q:"How do you configure video recording and trace collection in Playwright?",
  a:"`use: { video: 'retain-on-failure', trace: 'on-first-retry' }`. Video: off / on / retain-on-failure / on-first-retry. Trace: off / on / retain-on-failure / on-first-retry. Open traces with `npx playwright show-trace trace.zip` or from the HTML report. `on-first-retry` keeps CI fast and still gives a trace for flaky failures.",
  te:"Video, trace రెండూ config లో. on-first-retry పెడితే retry అయినప్పుడే trace — CI fast గా ఉంటుంది."}
 ],
 prac:["Write a custom fixture that returns a logged-in InventoryPage.","Add beforeEach goto + afterEach log on failure.","Split a long test into 3 test.step blocks and view them in the HTML report.","Read baseURL from a .env file with dotenv.","Turn on trace on-first-retry, force a failure with retries=1, open the trace."],
 rev:["Runner = discovery + fixtures + hooks + reports","Fixture: setup → use() → teardown","Test vs worker scope","beforeAll per worker","describe / test / step","use: screenshot, video, trace"]
},

{id:9, t:"Parallel Execution & Test Execution Optimisation", p:2,
 en:"Playwright runs test files in parallel worker processes. `fullyParallel` also splits tests inside a file. Speed comes from parallelism plus independent tests, API-based setup and reused login.",
 te:"Workers = ఒకేసారి tests run చేసే separate processes. Tests ఒకదానిపై ఒకటి ఆధారపడకపోతేనే parallel safe.",
 flow:["Suite of 200 tests","Split across N workers","Each worker = own browser","Each test = own context","Results merged into one report"],
 flowTe:"ప్రతి worker కి సొంత browser, ప్రతి test కి సొంత context — అందుకే ఒకదానికొకటి అడ్డు రావు.",
 qs:[
 {r:"03.19", q:"How do you implement parallel execution in Playwright?",
  a:"It's on by default across files. Set `workers` in config or `--workers=N` on the CLI. Add `fullyParallel: true` to also run tests within a file in parallel, or per file `test.describe.configure({ mode: 'parallel' })`. Across machines, use `--shard=1/4` and merge reports.",
  te:"Default గా files parallel గా run అవుతాయి. workers సంఖ్య config లో, fullyParallel తో file లోపల tests కూడా parallel."},
 {r:"03.20", q:"What is the role of workers in Playwright?",
  a:"A worker is an OS process that runs tests; each has its own browser instance. Tests are distributed to workers; if a test fails, that worker is discarded and a new one starts so failures don't leak. `testInfo.workerIndex` / `parallelIndex` help create unique data per worker.",
  te:"Worker = tests run చేసే process. ప్రతి worker కి సొంత browser. Test fail అయితే ఆ worker ని పక్కన పెట్టి కొత్తది start చేస్తుంది."},
 {r:"03.21", q:"What is the difference between workers and fullyParallel in Playwright?",
  a:"`workers` = **how many** processes run at once. `fullyParallel` = **what can be split**: false (default) → files run in parallel but tests inside a file run in order in one worker; true → individual tests are distributed across workers.",
  te:"workers = ఎన్ని processes. fullyParallel = file లోపలి tests ని కూడా విడదీయాలా వద్దా."},
 {r:"03.22", q:"How do you configure the maximum number of parallel workers?",
  a:"`workers: 4` or a percentage `workers: '50%'` of CPU cores in config; `--workers=4` on CLI (CLI wins). Typical: `workers: process.env.CI ? 2 : undefined` (undefined = half the cores locally).",
  te:"Config లో workers: 4 లేదా '50%'; CLI లో --workers=4.",
  code:`export default defineConfig({ workers: process.env.CI ? 2 : '50%' });
// npx playwright test --workers=4`},
 {r:"03.23", q:"How do you control parallel execution limits in Playwright?",
  a:"Global: `workers`. Per file/describe: `test.describe.configure({ mode: 'serial' })` (dependent steps, stop at first failure) or `'default'`. Per project: `workers` can't be set per project, but you can make projects depend on each other (`dependencies`) or run a project alone. Limit failures with `maxFailures`. Run one file at a time with `--workers=1` for debugging.",
  te:"Workers సంఖ్య, serial mode, maxFailures, debug కి --workers=1 — ఇవన్నీ limits.",
  code:`test.describe.configure({ mode: 'serial' });
// config: maxFailures: process.env.CI ? 10 : undefined`},
 {r:"04.1", q:"What challenges can occur during parallel execution, and how do you resolve them?",
  a:"Shared test data (two tests edit the same user/order) → unique data per test. Order dependency (test B needs A's data) → make tests independent or use serial mode. Server load / rate limits on stg → fewer workers. Shared files (downloads, reports) → unique paths with `testInfo.outputPath()`. Global login state collisions → one storageState per role, read-only.",
  te:"Shared data, tests మధ్య dependency, server load, ఒకే file paths — ఇవి problems. Unique data, independent tests, తక్కువ workers తో solve చేయండి."},
 {r:"04.2", q:"How do you handle shared test data and application state when tests run in parallel?",
  a:"Create data per test (via API in `beforeEach` or a fixture), with unique names (`order-${Date.now()}-${workerIndex}`). Keep read-only master data shared. Clean up in teardown. Use separate accounts per worker if the app allows one session per user.",
  te:"ప్రతి test తన data తానే API తో create చేసుకోవాలి, unique పేర్లతో. పని అయ్యాక delete చేయాలి.",
  code:`test('edit order', async ({ page, request }, testInfo) => {
  const name = 'order-' + Date.now() + '-' + testInfo.workerIndex;
  const res = await request.post('/api/orders', { data: { name } });
  const { id } = await res.json();
  await page.goto('/orders/' + id);
});`},
 {r:"04.3", q:"What steps do you take to reduce the overall execution time of automation test suites?",
  a:"1) Parallel workers + fullyParallel. 2) Log in once, reuse `storageState`. 3) Set up data through APIs, not UI. 4) Remove all `waitForTimeout`. 5) Tag and run `@smoke` on every commit, full regression nightly. 6) Shard across CI machines. 7) Block heavy third-party calls with `page.route`. 8) Delete duplicate/low-value tests. 9) Chromium only on PRs, all browsers nightly.",
  te:"Parallel, storageState reuse, API setup, sleeps తొలగించడం, smoke/regression విడదీయడం, sharding — ఇవి time తగ్గిస్తాయి."},
 {r:"04.4", q:"How would you optimise a test suite containing 50 file-upload scenarios to reduce execution time?",
  a:"Generate the 50 tests data-driven and run them fully parallel; reuse login with storageState; keep files small; upload via API for scenarios that only need the file present; test the UI upload path on a representative subset (types and edge cases), not all 50; shard in CI. See 02.15 for code.",
  te:"50 tests ని parallel గా, login reuse తో, అవసరమైన చోట API upload తో run చేయండి. UI upload ని ముఖ్యమైన file types కి మాత్రమే."}
 ],
 prac:["Run your suite with --workers=1, 2, 4 and record the times.","Turn on fullyParallel and find a test that breaks — fix its data.","Make a serial describe for a dependent 3-step flow.","Use testInfo.workerIndex to create unique user names.","Shard a suite: --shard=1/2 and --shard=2/2."],
 rev:["Workers = processes","fullyParallel = split inside files","Independent tests + unique data","serial mode for dependent flows","storageState + API setup = speed","Shard across machines"]
},

{id:10, t:"Debugging, Reporting & Flaky Test Management", p:3,
 en:"Debugging in Playwright means: reproduce, look (Trace Viewer, UI mode, Inspector), find the root cause, fix the cause — not the symptom. Flaky tests are fixed by better waits and isolated data, not by adding sleeps.",
 te:"Debugging = fail ని మళ్ళీ చూడడం (trace), అసలు కారణం కనుక్కోవడం, దాన్ని fix చేయడం. Flaky tests ని sleep తో కాదు, సరైన wait, unique data తో fix చేయాలి.",
 flow:["Test fails","Read error + screenshot in report","Open trace: actions, DOM, network, console","Reproduce: --headed / --debug / UI mode","Find cause: locator, timing, data, env","Fix + rerun with --repeat-each=10"],
 flowTe:"Error చదవండి → trace చూడండి → reproduce చేయండి → కారణం → fix → 10 సార్లు run చేసి stable అని confirm చేయండి.",
 table:{h:["Tool","Command","Shows"],r:[["UI mode","npx playwright test --ui","watch, time-travel, pick locators"],["Inspector","npx playwright test --debug / page.pause()","step through, live locator"],["Trace Viewer","npx playwright show-trace trace.zip","DOM snapshots, network, console"],["HTML report","npx playwright show-report","errors, screenshots, video, trace"],["Codegen","npx playwright codegen URL","record + locator picking"]]},
 qs:[
 {r:"04.5", q:"What debugging methods and tools are available in Playwright?",
  a:"UI mode (`--ui`), Playwright Inspector (`--debug` or `await page.pause()`), Trace Viewer, HTML report with screenshots/video, `--headed` and `slowMo`, VS Code extension breakpoints, `console.log` / `page.on('console')`, `DEBUG=pw:api` logs, and browser DevTools.",
  te:"UI mode, Inspector, Trace Viewer, HTML report, headed mode, VS Code breakpoints — ఇవి debugging tools."},
 {r:"04.6", q:"How do you troubleshoot and fix a failed test case in Playwright?",
  a:"1) Read the error and the line. 2) Open screenshot and trace from the report. 3) Classify: locator changed? timing? data? environment? real bug? 4) Reproduce locally with `--headed` or UI mode. 5) Fix the cause (better locator, web-first assertion, unique data). 6) Run with `--repeat-each=10` to prove stability. 7) If it's an app bug, raise it in JIRA with the trace attached.",
  te:"Error చదవండి, trace చూడండి, locator/timing/data/env/real bug లో ఏది కారణమో కనుక్కోండి, fix చేసి 10 సార్లు run చేయండి."},
 {r:"04.7", q:"How do you debug a test that passes locally but fails in Jenkins?",
  a:"Compare environments: headless vs headed, viewport, OS fonts, browser version, timezone/locale, base URL and env vars, test data, CPU (more parallel load), network/proxy. Get evidence from CI: trace on first retry, screenshots, video, console logs as artifacts. Reproduce locally with `CI=1`, headless, same workers and the official Playwright Docker image.",
  te:"Local vs Jenkins తేడాలు — headless, viewport, timezone, env variables, data, CPU load. Jenkins నుంచి trace తెచ్చి చూడండి; local లో అదే settings తో reproduce చేయండి."},
 {r:"04.8", q:"How do you use Playwright Inspector, Trace Viewer and browser developer tools for debugging?",
  a:"**Inspector**: `npx playwright test --debug` or `page.pause()` — step through actions, see highlighted elements, try locators live. **Trace Viewer**: timeline of every action with before/after DOM snapshots, network calls, console and source — best for CI failures. **DevTools**: in headed mode inspect DOM, check selectors in the console, watch network and console errors.",
  te:"Inspector = step by step run. Trace Viewer = fail అయిన test ని replay. DevTools = DOM, network, console చూడటం."},
 {r:"04.9", q:"How do you configure screenshots for failed test cases?",
  a:"Same as 03.17: `use: { screenshot: 'only-on-failure' }` — attached to the HTML/Allure report. Add `fullPage` manually where needed with `page.screenshot({ fullPage: true })`.",
  te:"Config లో screenshot: 'only-on-failure'."},
 {r:"04.10", q:"How do you handle flaky tests in Playwright automation?",
  a:"Detect: retries in CI (`retries: 2`) — a test that passes on retry is marked **flaky** in the report. Find cause with the trace. Fix: web-first assertions, wait for responses, unique data, isolated contexts, stable locators. Meanwhile quarantine with `test.fixme()` + a JIRA ticket — don't let retries hide it forever. Verify with `--repeat-each`.",
  te:"Retries తో flaky test ని గుర్తించి, trace తో కారణం కనుక్కుని fix చేయండి. Retries తో దాచకండి.",
  code:`// config
retries: process.env.CI ? 2 : 0,
// verify fix
// npx playwright test cart.spec.ts --repeat-each=20 --workers=4`},
 {r:"04.11", q:"What are the common reasons for flaky tests, and how do you prevent them?",
  a:"Fixed sleeps and missing waits; generic (non-retrying) assertions; dynamic/unstable locators; shared or leftover test data; test order dependency; animations and timing; unstable test environment or third-party services; network latency. Prevention: web-first assertions, wait for responses, unique data, independent tests, mock unstable third parties with `page.route`, disable animations, stable `data-testid`s.",
  te:"Sleeps, తప్పు assertions, మారే locators, shared data, tests మధ్య dependency, slow environment — ఇవి flaky కి కారణాలు."},
 {r:"04.12", q:"How do you analyse Playwright execution reports and identify the root cause of failures?",
  a:"Group failures by error type (timeout, assertion, locator not found, network 500). Check if many tests fail at the same step (environment or app bug) or one test (test issue). Read error + screenshot + trace. Check the Allure history/trend to see if it's new, flaky or long-standing. Share a summary: total, passed, failed, flaky, top causes, JIRA links.",
  te:"Failures ని type ప్రకారం group చేయండి. చాలా tests ఒకే step లో fail అయితే environment/app bug; ఒక్క test అయితే test problem."}
 ],
 prac:["Debug a failing test with --ui and pick a better locator.","Break a locator on purpose and read the trace in show-trace.","Run a test with --repeat-each=20 and report the flake rate.","Add page.on('console') logging for errors.","Write a 5-line failure summary from an HTML report."],
 rev:["UI mode, Inspector, Trace Viewer","Local vs CI differences","Flaky = passes on retry","Fix causes, not with sleeps","--repeat-each to verify","Group failures by type"]
},

{id:11, t:"Playwright Framework Design & Page Object Model", p:3,
 en:"A framework is the structure around tests: page objects, fixtures, test data, config per environment, utilities, reports and CI. POM keeps locators and actions in one class per page so tests read like user stories.",
 te:"Framework = tests చుట్టూ ఉండే structure. POM = ప్రతి page కి ఒక class, అందులో locators + actions. Tests చదవడానికి సులభంగా ఉంటాయి.",
 flow:["tests/ · specs (what to test)","fixtures/ · ready objects","pages/ · POM classes (how)","utils/ · helpers, API clients","test-data/ · JSON / env","playwright.config.ts · projects, reporters → CI"],
 flowTe:"Tests → fixtures → pages → utils/data; config అన్నింటినీ కలుపుతుంది.",
 qs:[
 {r:"04.13", q:"How would you design an automation framework using Playwright from scratch?",
  a:"1) `npm init playwright@latest` (TypeScript). 2) Config: baseURL from env, retries, reporters (html + allure), trace/screenshot/video, projects per browser + a setup project for auth. 3) `pages/` POM classes with a BasePage. 4) `fixtures/` extending `test` to inject page objects and logged-in state. 5) `test-data/` JSON + `.env` per environment. 6) `utils/` for API helpers, date/string helpers. 7) Tags (@smoke, @regression). 8) ESLint + Prettier. 9) CI pipeline (Jenkins/GitHub Actions) with reports as artifacts.",
  te:"Install → config → pages → fixtures → data → utils → tags → lint → CI — ఈ order లో build చేయండి."},
 {r:"04.14", q:"Can you explain the architecture and folder structure of your Playwright automation framework?",
  a:"Explain each folder's job and how a test flows through it.",
  te:"ప్రతి folder పని ఏంటో, ఒక test ఎలా ప్రయాణిస్తుందో చెప్పండి.",
  code:`playwright-framework/
├── tests/            ui/ api/ specs, tagged @smoke @regression
├── pages/            BasePage.ts, LoginPage.ts, CartPage.ts
├── fixtures/         index.ts  (test.extend: pages, auth)
├── test-data/        users.json, products.json
├── utils/            apiClient.ts, helpers.ts
├── auth/             *.json storageState (git-ignored)
├── .env.qa .env.stg  BASE_URL, credentials (git-ignored)
├── playwright.config.ts
└── Jenkinsfile / .github/workflows/tests.yml`},
 {r:"04.15", q:"How do you implement the Page Object Model (POM) in Playwright?",
  a:"One class per page: constructor takes `page`, locators are `readonly` fields, methods are user actions. Keep assertions mostly in tests (or as clearly named `expect…` methods). Inject via fixtures.",
  te:"ప్రతి page కి ఒక class — constructor లో page, readonly locators, user actions methods.",
  code:`import { Page, Locator } from '@playwright/test';
export class LoginPage {
  readonly username: Locator;
  readonly password: Locator;
  readonly loginBtn: Locator;
  constructor(private readonly page: Page) {
    this.username = page.getByPlaceholder('Username');
    this.password = page.getByPlaceholder('Password');
    this.loginBtn = page.getByRole('button', { name: 'Login' });
  }
  async goto() { await this.page.goto('/'); }
  async login(user: string, pass: string) {
    await this.username.fill(user);
    await this.password.fill(pass);
    await this.loginBtn.click();
  }
}`},
 {r:"04.16", q:"How do you maintain reusable methods and common utilities in your framework?",
  a:"A `BasePage` for shared actions (header, menu, toast). `utils/` for pure helpers (random data, dates, currency). An API client wrapper for setup calls. Custom fixtures for repeated setup. Rules: no duplication (DRY), small single-purpose functions, typed parameters, and code review.",
  te:"Common actions BasePage లో, helpers utils లో, repeated setup fixtures లో — ఒకే code రెండు సార్లు రాయకండి."},
 {r:"04.17", q:"How do you manage and access test data files in your automation framework?",
  a:"Static data in JSON/TS files under `test-data/` imported with types; environment-specific values in `.env.<env>`; dynamic data generated per test (faker, timestamps) or created through APIs; secrets never in git — from CI credentials. Data-driven tests loop over the data array.",
  te:"Static data JSON లో, environment values .env లో, dynamic data test సమయంలో create, passwords CI secrets లో.",
  code:`import users from '../test-data/users.json';
for (const u of users.invalid) {
  test('invalid login: ' + u.name, async ({ loginPage }) => {
    await loginPage.login(u.name, u.password);
    await expect(loginPage.error).toContainText(u.error);
  });
}`},
 {r:"04.18", q:"Do you use external libraries to read or manage test data? If so, which ones and why?",
  a:"`dotenv` — load `.env` files per environment. `@faker-js/faker` — realistic unique names, emails, addresses. `xlsx` — read Excel data sheets business teams maintain. `csv-parse` — CSV data. JSON needs no library (import). Use them only where they remove real work.",
  te:"dotenv (env), faker (random data), xlsx (Excel), csv-parse (CSV). JSON కి library అవసరం లేదు."},
 {r:"04.19", q:"How do you implement environment-specific configurations in your framework?",
  a:"One `.env.<env>` file per environment, loaded by `dotenv` in the config based on `ENV` (e.g. `ENV=stg npx playwright test`). `use.baseURL = process.env.BASE_URL`. Optionally a project per environment. CI passes `ENV` and secrets as parameters/credentials.",
  te:"ప్రతి environment కి .env file, ENV variable తో ఏది load చేయాలో decide.",
  code:`import dotenv from 'dotenv';
dotenv.config({ path: '.env.' + (process.env.ENV || 'qa') });
export default defineConfig({ use: { baseURL: process.env.BASE_URL } });
// ENV=stg npx playwright test`},
 {r:"04.20", q:"How do you manage authentication and reuse login sessions across test cases?",
  a:"A **setup project** logs in once per role and saves `storageState` (cookies + localStorage) to a JSON file. Other projects depend on it and load the file, so every test starts logged in. Multiple roles → one file each. Files are git-ignored and refreshed every run.",
  te:"Setup project లో ఒక్కసారి login చేసి storageState file లో save; మిగతా tests ఆ file తో login అయ్యే start అవుతాయి.",
  code:`// tests/auth.setup.ts
import { test as setup } from '@playwright/test';
setup('authenticate', async ({ page }) => {
  await page.goto('/');
  await page.getByPlaceholder('Username').fill(process.env.USER!);
  await page.getByPlaceholder('Password').fill(process.env.PASS!);
  await page.getByRole('button', { name: 'Login' }).click();
  await page.context().storageState({ path: 'auth/user.json' });
});
// config projects:
// { name: 'setup', testMatch: /.*\\.setup\\.ts/ },
// { name: 'chromium', use: { storageState: 'auth/user.json' }, dependencies: ['setup'] }`}
 ],
 prac:["Write LoginPage, InventoryPage and CartPage classes for saucedemo.","Create a fixture that injects all three.","Add .env.qa and .env.stg and switch with ENV.","Add an auth setup project with storageState.","Make a data-driven invalid-login test from JSON."],
 rev:["Folder jobs","POM: readonly locators + actions","BasePage + utils + fixtures","Data: JSON / .env / API / faker","dotenv per env","Setup project + storageState"]
},

{id:12, t:"JavaScript / TypeScript Fundamentals for Playwright", p:3,
 en:"Playwright tests are JavaScript/TypeScript programs. You need Promises and async/await, callbacks, arrays and strings, and why TypeScript's types make big frameworks safer.",
 te:"Playwright tests JS/TS programs. Promises, async/await, callbacks, arrays, strings, TypeScript types — ఇవి తప్పనిసరి.",
 flow:["Call async function","Returns Promise (pending)","await pauses this function only","Promise fulfilled → value / rejected → error","Next line runs (try/catch for errors)"],
 flowTe:"Promise = భవిష్యత్తులో వచ్చే result కి receipt. await ఆ result వచ్చే వరకు ఆ function ని మాత్రమే ఆపుతుంది.",
 table:{h:["Point","JavaScript","TypeScript"],r:[["Types","dynamic, checked at run time","static, checked before run"],["Errors found","when test runs","in editor / tsc"],["Autocomplete","limited","full (Page, Locator APIs)"],["Interfaces, generics, enums","no","yes"],["Setup","none","none with Playwright (built-in)"]]},
 qs:[
 {r:"04.21", q:"Why did you choose JavaScript instead of TypeScript for your Playwright automation scripts?",
  a:"**You use TypeScript, so answer the reverse honestly:** \"We chose TypeScript, not JavaScript — for type safety, autocomplete and easier refactoring in a growing framework. Playwright runs TS out of the box, so there's no extra cost.\" If a team did choose JS, valid reasons are: small suite, team only knows JS, quick scripts, no build step.",
  te:"మీరు TypeScript వాడుతున్నారు — కాబట్టి \"మేము TS ఎందుకు ఎంచుకున్నాం\" అని నిజాయితీగా చెప్పండి."},
 {r:"04.22", q:"Why might you choose TypeScript over JavaScript for an automation framework?",
  a:"Catches mistakes before running (wrong method names, wrong argument types, undefined fields); autocomplete for Page/Locator APIs; safer refactors across many page objects; interfaces describe test data shapes; access modifiers (`readonly`, `private`) protect page-object internals; better team collaboration.",
  te:"Run చేయకముందే errors దొరుకుతాయి, autocomplete, safe refactoring, interfaces, readonly — పెద్ద framework కి TS మంచిది."},
 {r:"04.23", q:"What are the differences between JavaScript and TypeScript?",
  a:"TypeScript is a superset of JavaScript that adds static types and compiles to JS. JS is dynamically typed (errors at run time); TS is statically typed (errors at compile time). TS adds interfaces, type aliases, generics, enums, access modifiers, and better tooling. All JS is valid TS.",
  te:"TS = JS + types. JS లో errors run time లో; TS లో code రాస్తున్నప్పుడే.",
  code:`// JS: runs, fails later
function total(price, qty) { return price * qty; }
total('10', 2); // 20 (string coerced!)
// TS: error in the editor
function totalTs(price: number, qty: number): number { return price * qty; }
// totalTs('10', 2); // ❌ Argument of type 'string' is not assignable to 'number'`},
 {r:"05.1", q:"What is a Promise in JavaScript?",
  a:"An object representing a value that will be available later. States: **pending** → **fulfilled** (value) or **rejected** (error). Consume it with `await` or `.then()/.catch()`. Every Playwright action returns a Promise.",
  te:"Promise = ఇప్పుడు కాకుండా తర్వాత వచ్చే result కి హామీ. pending → fulfilled లేదా rejected.",
  code:`const p = new Promise((resolve, reject) => {
  setTimeout(() => resolve('order placed'), 1000);
});
p.then(v => console.log(v)).catch(e => console.error(e));`},
 {r:"05.2", q:"What is an asynchronous operation in JavaScript?",
  a:"Work that finishes later without blocking the rest of the program — network calls, timers, file reads, browser actions. JavaScript starts it, continues, and handles the result via a callback/Promise when it completes (event loop).",
  te:"Async operation = పూర్తి అవడానికి సమయం పట్టే పని (API call, browser click). JS దాని కోసం ఆగకుండా ముందుకు వెళ్తుంది; result వచ్చాక handle చేస్తుంది."},
 {r:"05.3", q:"What is the difference between async and await?",
  a:"`async` marks a function: it always returns a Promise and may use `await` inside. `await` pauses that async function until a Promise settles and gives its value (or throws its error). async = the function's label; await = the pause point.",
  te:"async = function కి label (Promise return చేస్తుంది). await = ఆ function లోపల Promise result వచ్చే వరకు ఆగే చోటు."},
 {r:"05.4", q:"What is the purpose of the then() method in JavaScript Promises?",
  a:"`.then(onFulfilled, onRejected)` registers what to do when the Promise settles and returns a **new** Promise, enabling chaining. `.catch()` handles errors, `.finally()` runs either way. `await` is cleaner syntax for the same thing.",
  te:"then() = Promise పూర్తయ్యాక ఏమి చేయాలో చెప్పడం. కొత్త Promise ఇస్తుంది కాబట్టి chain చేయవచ్చు.",
  code:`page.goto('/')
  .then(() => page.title())
  .then(title => console.log(title))
  .catch(err => console.error(err));`},
 {r:"05.5", q:"What is a callback function? Explain with a simple example from a Playwright test script.",
  a:"A function passed to another function to be called later. In Playwright the test body itself is a callback passed to `test()`; so are hooks, `page.on('dialog', d => …)`, and array helpers like `.map()`.",
  te:"Callback = ఇంకో function కి argument గా ఇచ్చే function; తర్వాత అది call చేస్తుంది. test() కి ఇచ్చే async function కూడా callback.",
  code:`test('title', async ({ page }) => {      // callback to test()
  page.on('dialog', d => d.accept());      // callback to page.on
  await page.goto('/');
});`},
 {r:"05.6", q:"What arguments are passed to callback functions in Playwright? Explain with an example.",
  a:"The test callback receives (1) an object of **fixtures** — `{ page, context, browser, request, browserName, baseURL… }` — and (2) **testInfo** (title, retry, workerIndex, outputPath, attach). Event callbacks receive the event object: `page.on('dialog', dialog)`, `page.on('response', response)`, `page.on('console', msg)`. Fixture definitions receive `(fixtures, use, testInfo)`.",
  te:"Test callback కి fixtures object + testInfo వస్తాయి. Event callbacks కి ఆ event object (dialog, response, console message) వస్తుంది.",
  code:`test('demo', async ({ page, browserName }, testInfo) => {
  console.log(browserName, testInfo.title, testInfo.retry);
  page.on('response', r => { if (r.status() >= 500) console.log('5xx', r.url()); });
});`},
 {r:"05.7", q:"What is the difference between Promise.all() and Promise.allSettled()?",
  a:"`Promise.all` resolves with all values when **all** succeed, and rejects **immediately** when any one fails. `Promise.allSettled` waits for **all** to finish and returns each result as `{ status: 'fulfilled', value }` or `{ status: 'rejected', reason }` — never rejects. Use `all` when every result is required; `allSettled` when you want every outcome (e.g. checking many URLs).",
  te:"all = ఒక్కటి fail అయినా వెంటనే fail. allSettled = అన్నీ పూర్తయ్యే వరకు ఆగి, ప్రతి దాని result ఇస్తుంది.",
  code:`const urls = ['/api/a', '/api/b', '/api/c'];
const res = await Promise.allSettled(urls.map(u => request.get(u)));
res.forEach((r, i) => console.log(urls[i], r.status));`},
 {r:"05.8", q:"What is the difference between push(), pop() and shift() array methods in JavaScript?",
  a:"`push(x)` adds to the **end** (returns new length). `pop()` removes from the **end** (returns the item). `shift()` removes from the **start** (returns the item). `unshift(x)` adds to the start. All change the original array.",
  te:"push = చివర add. pop = చివరిది తీసేయడం. shift = మొదటిది తీసేయడం.",
  code:`const items = ['Backpack', 'Bike Light'];
items.push('Onesie');   // ['Backpack','Bike Light','Onesie']
items.pop();            // returns 'Onesie'
items.shift();          // returns 'Backpack' → ['Bike Light']`},
 {r:"05.9", q:"How would you find duplicate characters in a string using JavaScript? (also 05.18)",
  a:"Count each character with a Map (or object), then keep those with count > 1. O(n) time.",
  te:"ప్రతి character ఎన్ని సార్లు వచ్చిందో Map లో count చేసి, 1 కంటే ఎక్కువ ఉన్నవి తీసుకోండి.",
  code:`function duplicates(str: string): string[] {
  const count = new Map<string, number>();
  for (const ch of str.toLowerCase()) {
    if (ch === ' ') continue;
    count.set(ch, (count.get(ch) || 0) + 1);
  }
  return [...count].filter(([, n]) => n > 1).map(([ch]) => ch);
}
console.log(duplicates('Playwright Automation')); // ['a','i','t','o']`},
 {r:"05.10", q:"How would you format and display the current date in Playwright using a format such as '17th October 2026'?",
  a:"Build it with `Date` + `toLocaleString` for the month, and a helper for the ordinal suffix (st, nd, rd, th; 11–13 are 'th'). Use it to assert dates shown in the UI.",
  te:"Date object తో day, month, year తీసి, day కి st/nd/rd/th suffix add చేయండి (11, 12, 13 కి th).",
  code:`function formatDate(d = new Date()): string {
  const day = d.getDate();
  const suffix = (day % 100 >= 11 && day % 100 <= 13) ? 'th'
    : ({ 1: 'st', 2: 'nd', 3: 'rd' } as Record<number, string>)[day % 10] || 'th';
  const month = d.toLocaleString('en-GB', { month: 'long' });
  return day + suffix + ' ' + month + ' ' + d.getFullYear();
}
console.log(formatDate(new Date(2026, 9, 17))); // 17th October 2026`}
 ],
 prac:["Write a Promise that resolves after 1 s and await it.","Rewrite a .then() chain with async/await.","Use Promise.allSettled to check 5 URLs' status codes.","Find duplicate characters in 'Honebi Automation'.","Print today's date as '8th December 2026'."],
 rev:["TS = JS + static types","Promise states","async returns Promise; await pauses","then / catch / finally","Callbacks: test body, page.on","all vs allSettled","push / pop / shift"]
}
);
