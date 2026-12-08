window.CH = window.CH || [];
CH.push(
{id:1, t:"Professional Experience & Project Discussion", p:3,
 en:"These 10 questions open almost every interview. Your answers decide which technical questions come next and the level you are judged at. Use real numbers; fill every [ ] from your own work.",
 te:"ఈ chapter లో technical concept లేదు — మీ experience ని ఒక కథలాగా, numbers తో, నిజాయితీగా చెప్పడం నేర్చుకుంటాం. మీరు చెప్పిన answer ఆధారంగానే interviewer తర్వాత questions అడుగుతారు.",
 flow:["Context · company + product","Role · what you own","Action · tools you used","Result · numbers","Learning · what you'd do next"],
 flowTe:"ప్రతి answer ఈ 5 steps లో, 60–90 seconds లో చెప్పండి.",
 tip:"Joined Honebi 18 Aug 2023 → about 3 years 4 months by Dec 2026 (incl. 6-month stipend). Pick ONE figure and use it the same way on resume, LinkedIn and in interviews.",
 qs:[
 {r:"01.1", q:"Walk me through your overall experience in automation testing and the technical skills you have acquired.",
  a:"Answer in time order, not as a tool list: \"I'm a QA Automation Engineer at Honebi, a retail-tech company, since Aug 2023. I started with manual testing — smoke, sanity, regression, test case design, JIRA bugs and SQL checks. Then I moved to **Playwright with TypeScript** using POM, Postman for APIs, Jenkins and GitHub Actions for CI, and Allure reports. I test our POS billing, Page Builder and client admin apps, and own [ ] automated tests that run in [ ] minutes.\"",
  te:"మొదట manual testing తో మొదలుపెట్టి, తర్వాత Playwright + TypeScript automation కి ఎలా మారారో order లో చెప్పండి. Tools list చదవకండి — ప్రతి tool ని ఏ పనికి వాడారో చెప్పండి.",
  fu:"Why did you move from manual to automation? · Which part of the framework did you build yourself?"},
 {r:"01.2", q:"Describe your most recent project: business domain, architecture, team structure and responsibilities.",
  a:"Pick ONE project and cover 4 points. **Domain:** retail POS — billing, coupons, BOGO, Bill Buster offers, exchanges. **Architecture:** web UI + REST APIs + database, with stg and prod environments. **Team:** [ ] developers, [ ] QA, a product owner, 2-week sprints in JIRA. **You:** test design, order-flow automation, API checks in Postman, SQL validation of orders, regression before each release.",
  te:"ఒక్క project మాత్రమే — domain (ఏ business), architecture (UI + API + DB), team size, మీ బాధ్యతలు. POS order flow (normal, coupon, BOGO, exchange) మంచి example ఎందుకంటే business logic ఎక్కువ.",
  fu:"Which flow was hardest to automate? · How do you test discount calculations? (UI total vs API response vs DB value)"},
 {r:"01.3", q:"What automation frameworks and tools have you worked with, and what is your hands-on experience with Playwright?",
  a:"Name the stack, then prove depth with concrete things you did: \"Playwright Test with TypeScript and POM. I write locators with `getByRole` and `getByTestId`, use fixtures and `storageState` for logged-in sessions, set retries, traces and screenshots in `playwright.config.ts`, run tests in parallel with workers, and publish Allure reports from Jenkins.\"",
  te:"\"Playwright తెలుసు\" అనడం సరిపోదు. Locators, fixtures, storageState, config, parallel workers, reports — మీరు నిజంగా చేసిన 3 విషయాలు చెప్పండి.",
  fu:"Show me how you'd write a fixture. · Why storageState instead of logging in every test?"},
 {r:"01.4", q:"Which programming languages have you used for automation scripting?",
  a:"\"**TypeScript** is my main language for Playwright; I'm comfortable in **JavaScript** since TypeScript compiles to it. I use **SQL** daily for database validation. I haven't used Java in a project, but I understand the OOP concepts Selenium frameworks use.\" Be honest — a wrong claim is exposed by the first follow-up.",
  te:"మీకు తెలిసిన languages నిజాయితీగా చెప్పండి. Java రాదు అంటే దాచకండి — \"concepts తెలుసు, project లో వాడలేదు\" అని చెప్పడం safe.",
  fu:"What TypeScript features do you use? (types, interfaces, access modifiers, generics)"},
 {r:"01.5", q:"How many test cases have you automated, and how long does execution take?",
  a:"Give numbers per suite, not one total: smoke [ ] tests in [ ] min on every deploy; regression [ ] tests in [ ] min nightly with [ ] workers; API [ ] tests in [ ] min. Add a before/after if you have one: \"regression went from [90] min sequential to [35] min with 4 workers.\"",
  te:"Total ఒక్కటే చెప్పకండి — smoke, regression, API గా విడదీసి, ఎంత సమయం, ఎన్ని workers అని చెప్పండి. Before/after time ఉంటే చాలా బలం.",
  fu:"Why only that many? → We automate stable, repeated, high-value flows; exploratory and one-time checks stay manual."},
 {r:"01.6", q:"Can you give a specific project example with the number of test cases automated and their execution time?",
  a:"Use one module: \"In POS order placement I automated [ ] scenarios — normal order, coupon, BOGO, Bill Buster, BOGO discount and exchange — each checking UI total, API response and the DB order row. They run in [ ] minutes on stg after every deployment.\"",
  te:"ఒక module example: ఎన్ని scenarios, ప్రతి scenario లో ఏమి check చేశారు (UI, API, DB), ఎంత సేపు run అవుతుంది.",
  fu:"How do you keep test data clean between runs?"},
 {r:"01.7", q:"What are the major challenges you have faced with Playwright, and how did you overcome them?",
  a:"Tell 2–3 stories as **Problem → Cause → Fix → Result**. Flaky CI runs → fixed sleeps and shared data → web-first assertions + unique data per test. Dynamic IDs → generated attributes → `getByRole` + `data-testid` agreed with devs. Slow login in every test → UI login repeated → log in once, reuse `storageState`. Fails only in Jenkins → different viewport/env → same viewport in config, trace on first retry, env variables.",
  te:"\"Challenges రాలేదు\" అని ఎప్పుడూ చెప్పకండి. Problem ఏంటి, ఎందుకు వచ్చింది, ఎలా fix చేశారు, result ఏంటి — ఈ order లో.",
  fu:"How did you measure that flakiness went down?"},
 {r:"01.8", q:"What recent features or enhancements have you implemented in your Playwright framework?",
  a:"Pick real additions and say why + what improved: Allure reporting (clear failure history), GitHub Actions workflow (tests on every PR), `storageState` login reuse (faster suite), API-based test data setup (no UI setup steps), tags `@smoke` / `@regression` run with `--grep` (fast feedback).",
  te:"మీరు framework లో కొత్తగా add చేసిన feature — ఎందుకు add చేశారు, దాని వల్ల ఏమి మెరుగైంది (time, stability, visibility).",
  fu:"How do tags work in Playwright? (`test('x @smoke', …)` or `{ tag: '@smoke' }`, run with `--grep @smoke`)"},
 {r:"01.9", q:"Have you created an automation framework from scratch? If so, explain the process and architecture.",
  a:"If you built your Sauce Demo framework, walk the steps: `npm init playwright@latest` → config (baseURL, retries, reporters, projects) → `pages/` POM classes → fixtures and test data → `tests/` specs with tags → CI pipeline + Allure. If the company framework existed already, say which modules you added. Full design is in Chapter 11.",
  te:"Scratch నుంచి చేశారా అంటే — install, config, pages (POM), fixtures, data, specs, CI — order లో steps చెప్పండి. Company framework ఉంటే \"ఈ modules నేను add చేశాను\" అని చెప్పండి.",
  fu:"Why POM? · Where do you keep credentials?"},
 {r:"01.10", q:"Have you prepared a test strategy document? What key sections did you include?",
  a:"A test **strategy** is the long-lived 'how we test' document for the product; a test **plan** is per release. Sections: scope (in/out), test levels and types, automation approach, environments and test data, entry/exit criteria, defect process (JIRA, severity vs priority), risks and mitigation, reports and metrics, roles.",
  te:"Test strategy = మొత్తం project కి \"ఎలా test చేస్తాం\" అనే document. Test plan = ఒక release కి. మీరు contribute చేసిన sections (automation approach, test data) చెప్పండి.",
  fu:"Difference between severity and priority?"}
 ],
 prac:["Write your Q1 answer in 120 words and time it (target 75 seconds).","Fill the Q5 numbers with your real suites.","Write two challenge stories as Problem → Cause → Fix → Result."],
 rev:["Answer formula: Context → Role → Action → Result → Learning","One project, four points","Numbers per suite","Honest about Java/Selenium","Strategy vs plan"]
},

{id:2, t:"Playwright Fundamentals & Architecture", p:3,
 en:"Playwright is Microsoft's open-source end-to-end testing framework: one API for Chromium, Firefox and WebKit, with auto-waiting, web-first assertions, isolated browser contexts, parallel workers and Trace Viewer built in.",
 te:"Playwright అనేది Microsoft తయారు చేసిన open-source E2E testing framework. ఒకే code తో Chrome, Firefox, Safari (WebKit) మూడింటిలో test చేయవచ్చు. Auto-waiting వల్ల sleep అవసరం లేదు.",
 flow:["Your test code (TS / JS)","Playwright Test runner · workers, fixtures","Client library · page.click, expect","One WebSocket (stays open)","Playwright server / driver (Node.js)","Chromium (CDP) · Firefox · WebKit"],
 flowTe:"Selenium లో ప్రతి step కి కొత్త HTTP call; Playwright లో ఒకే connection open గా ఉంటుంది — అందుకే fast.",
 table:{h:["Feature","What it means","Telugu"],r:[["Auto-waiting","Waits till element is visible, stable, enabled","ready అయ్యే వరకు wait"],["Web-first assertions","`expect(locator)` retries till true","మళ్ళీ మళ్ళీ check"],["Browser contexts","Isolated incognito-like sessions","వేర్వేరు users"],["Parallel workers","Test files run together","ఒకేసారి చాలా tests"],["Codegen","Records actions as code","record చేసి code"],["Trace Viewer","Replay a failed test step by step","fail ని replay"],["page.route()","Mock or block network calls","API mock"]]},
 qs:[
 {r:"01.11", q:"What is Playwright, and what are its key features?",
  a:"Playwright is an open-source end-to-end testing framework from Microsoft. It automates Chromium, Firefox and WebKit with one API, waits automatically for elements, runs tests in parallel in isolated browser contexts, and ships with its own runner, assertions, tracing, reporting, codegen and network mocking. Limits: no desktop apps and no real mobile devices (emulation only).",
  te:"Playwright = web app ని user లాగా click, type చేసి test చేసే tool. Auto-waiting, parallel run, trace viewer — అన్నీ built-in. Desktop apps, real mobile devices support లేదు.",
  fu:"Is Playwright only for testing? (also scraping/automation; @playwright/test is the testing layer)"},
 {r:"01.12", q:"What are the major differences between Playwright and Selenium?",
  a:"Playwright keeps **one persistent WebSocket** to its server; Selenium (W3C WebDriver) sends **one HTTP request per command** through a driver. Playwright has auto-wait, built-in runner and assertions, cheap contexts for isolation, Trace Viewer and native network mocking. Selenium has wider legacy browser support, real devices through Appium, more languages and the largest community. Compare, don't attack.",
  te:"Selenium ప్రతి command కి ఒక HTTP request; Playwright ఒకే WebSocket. Selenium లో waits మనమే రాయాలి, Playwright లో automatic. కానీ పాత browsers, real mobile devices కి Selenium/Appium మంచిది.",
  fu:"When would you still choose Selenium?"},
 {r:"01.13", q:"How does Playwright's architecture work?",
  a:"Test code → Playwright Test runner (workers, fixtures, reporters) → client library → one WebSocket/pipe → Playwright server (Node.js driver) → browser protocol: CDP for Chromium, patched protocols for Firefox and WebKit. For a click, the server runs actionability checks (attached, visible, stable, enabled, receives events), the browser clicks, and the Promise resolves. Because the connection stays open, the browser can also push events (popup, dialog, download) back to the test.",
  te:"Test code command ఇస్తుంది → WebSocket లో server కి వెళ్తుంది → element ready అయిందో server check చేస్తుంది → browser click చేస్తుంది → result తిరిగి వస్తుంది. Connection open గా ఉండటం వల్ల browser events కూడా push అవుతాయి.",
  fu:"Does Playwright use the real browser? (stock Chromium; lightly patched Firefox & WebKit builds downloaded by `npx playwright install`)"},
 {r:"01.14", q:"What is the difference between a Browser, BrowserContext and Page?",
  a:"**Browser** = the browser process (`chromium.launch()`). **BrowserContext** = an isolated incognito-like session inside it with its own cookies, storage and permissions (`browser.newContext()`). **Page** = one tab in a context (`context.newPage()`). Playwright Test creates a fresh context and page for every test automatically.",
  te:"Browser = Chrome app, Context = కొత్త incognito window (own cookies/session), Page = ఆ window లో ఒక tab. ప్రతి test కి కొత్త context automatic గా వస్తుంది.",
  code:`import { chromium } from '@playwright/test';
const browser = await chromium.launch();   // 1 process
const context = await browser.newContext(); // isolated session
const page = await context.newPage();       // one tab
await page.goto('https://www.saucedemo.com');
await browser.close();`,
  fu:"Do two pages in one context share cookies? (yes; two contexts do not)"},
 {r:"01.15", q:"How does a browser context work in Playwright?",
  a:"One browser is launched per worker. Each test gets `browser.newContext()`: a new, empty storage area (cookies, localStorage, sessionStorage, cache, permissions). Pages in that context share it. When the test ends, the context is closed and its data discarded. A context costs milliseconds, far less than a new browser. Useful options: `storageState`, `viewport`, `locale`, `timezoneId`, `geolocation` + `permissions`, `httpCredentials`, `recordVideo`, `...devices['iPhone 14']`.",
  te:"Context అంటే ఒక browser లోనే వేరే user profile. పాత cookies, login data ఉండవు — test isolation. కొత్త browser open చేయడం కంటే చాలా fast.",
  fu:"Common mistake: one global page shared across tests → order dependency, breaks in parallel."},
 {r:"01.16", q:"How do you handle multiple users using separate browser contexts?",
  a:"Use the `browser` fixture and create one context per user, each with its own `storageState` file. Example: admin creates coupon SAVE10, cashier applies it — both sessions live together.",
  te:"ఇద్దరు users ఒకేసారి కావాలంటే ఒకే browser లో రెండు contexts. ప్రతి context కి దాని login file (storageState). Sessions కలవవు.",
  code:`test('admin creates, cashier applies', async ({ browser }) => {
  const adminCtx = await browser.newContext({ storageState: 'auth/admin.json' });
  const cashCtx  = await browser.newContext({ storageState: 'auth/cashier.json' });
  const admin = await adminCtx.newPage();
  const cashier = await cashCtx.newPage();
  await admin.goto('/admin/coupons');
  await admin.getByLabel('Code').fill('SAVE10');
  await admin.getByRole('button', { name: 'Save' }).click();
  await cashier.goto('/pos/billing');
  await cashier.getByPlaceholder('Coupon code').fill('SAVE10');
  await cashier.getByRole('button', { name: 'Apply' }).click();
  await expect(cashier.getByTestId('discount')).toHaveText('10%');
  await adminCtx.close(); await cashCtx.close();
});`,
  fu:"How do you create admin.json? (log in once in a setup project, then `page.context().storageState({ path })`)"},
 {r:"01.17", q:"What is the difference between locators and selectors in Playwright?",
  a:"A **selector** is a string (`'#login'`, `'//button'`). A **Locator** is an object holding a selector plus logic: it is **lazy** (searches only when you act or assert), **auto-waits**, is **strict** (throws if an action matches 2+ elements) and is **never stale** because it re-queries the DOM each time.",
  te:"Selector = element కి address (string). Locator = ఆ address తో click/expect చేసే సమయంలో మళ్ళీ వెతికి, wait చేసి, action చేసే smart object. అందుకే stale element error రాదు.",
  code:`const loginBtn = page.locator('#login-button'); // nothing searched yet
await loginBtn.click();                          // searched + waited now
await expect(loginBtn).toBeHidden();             // searched again, retried`,
  fu:"What is strict mode and how do you fix a violation? (.filter(), a more specific locator, .first() only as last resort)"},
 {r:"01.18", q:"What are the different locator strategies available in Playwright?",
  a:"Recommended order (user-facing first): `getByRole` → `getByLabel` → `getByPlaceholder` → `getByText` → `getByAltText` → `getByTitle` → `getByTestId` → CSS `locator('#id')` → XPath `locator('//…')`. Refine with `.filter({ hasText })`, `.filter({ has })`, `.and()`, `.or()`, chaining, `.first()`, `.last()`, `.nth()`.",
  te:"User కి కనిపించే వాటితో (role, label, text) మొదట వెతకండి — UI design మారినా అవి మారవు. CSS/XPath చివరి option.",
  fu:"Why is getByRole preferred? (matches how users and screen readers see the page; survives class/ID changes)"},
 {r:"01.19", q:"How do you handle dynamically changing elements without using XPath?",
  a:"Don't depend on generated IDs. Use role + accessible name, regex for partly changing text, a stable `data-testid`, partial attribute CSS (`[id^=\"btn-\"]`), filtering a list by text or child, and chaining from a stable parent.",
  te:"మారే ID ల మీద ఆధారపడకండి. Button text (role + name), regex, data-testid, లేదా product card ని text తో filter చేసి దానిలో button ని వెతకండి.",
  code:`await page.getByRole('heading', { name: /Order #\\d+/ }).waitFor();
const item = page.locator('.inventory_item').filter({ hasText: 'Sauce Labs Backpack' });
await item.getByRole('button', { name: 'Add to cart' }).click();
await expect(page.locator('.shopping_cart_badge')).toHaveText('1');`},
 {r:"01.20", q:"How do you verify whether an element has been removed from the DOM rather than simply hidden?",
  a:"`toBeHidden()` passes in **both** cases (invisible OR absent), so it cannot prove removal. Removed: `await expect(loc).not.toBeAttached()` or `toHaveCount(0)`. Hidden but present: `toBeAttached()` + `toBeHidden()`. Avoid `expect(await loc.count()).toBe(0)` — it checks once with no retry.",
  te:"Hidden అంటే DOM లో ఉంది కానీ కనిపించదు. Removed అంటే DOM నుంచి పూర్తిగా పోయింది. Removal prove చేయడానికి not.toBeAttached() లేదా toHaveCount(0).",
  code:`await page.getByRole('button', { name: 'Close' }).click();
await expect(page.getByTestId('toast')).not.toBeAttached();   // removed
await expect(page.getByTestId('menu')).toBeAttached();        // still in DOM
await expect(page.getByTestId('menu')).toBeHidden();          // but hidden`},
 {r:"01.21", q:"How do you handle browser compatibility testing using Playwright?",
  a:"Define one **project** per browser/device in `playwright.config.ts`; every test runs once per project. Run one with `--project=firefox`. Skip known browser bugs with `test.skip(browserName === 'webkit', 'JIRA-123')`. Common practice: Chromium on every commit, all browsers nightly. WebKit is Safari's engine, not the full Safari app; real devices need Appium or a device cloud.",
  te:"Config లో ప్రతి browser కి ఒక project రాయండి — అదే test Chrome, Firefox, Safari, mobile లో run అవుతుంది.",
  code:`projects: [
  { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  { name: 'firefox',  use: { ...devices['Desktop Firefox'] } },
  { name: 'webkit',   use: { ...devices['Desktop Safari'] } },
  { name: 'edge',     use: { ...devices['Desktop Edge'], channel: 'msedge' } },
  { name: 'mobile',   use: { ...devices['Pixel 7'] } },
]`}
 ],
 prac:["Print the saucedemo.com title in chromium, firefox and webkit projects.","Log in using only getBy* locators (no CSS / XPath).","Open two contexts: log in on one and prove the other is redirected to login.","Add and remove the Bike Light, then prove the cart badge is gone with toHaveCount(0).","Trigger a strict-mode error on 'Add to cart', read it, then fix it with .filter()."],
 rev:["Playwright = 1 API, 3 engines","WebSocket vs HTTP-per-command","Browser → Context → Page","Locator is lazy, strict, never stale","getByRole first, XPath last","toBeHidden can't prove removal","projects for cross-browser"]
},

{id:3, t:"Locators & Web Element Handling", p:3,
 en:"Locators are how a test finds elements. Good locators read like what a user sees (role, label, text) and survive UI refactors; bad ones depend on generated IDs and deep DOM paths.",
 te:"Locator అంటే page లో element ని వెతికే పద్ధతి. మంచి locator user కి కనిపించే దాని మీద ఉంటుంది (role, label, text) — developers code మార్చినా break కాదు.",
 flow:["Need an element","Has role + visible name? → getByRole","Form field with label? → getByLabel / getByPlaceholder","Only text? → getByText","Dev added data-testid? → getByTestId","Nothing stable? → CSS, then XPath (last)"],
 flowTe:"పై నుంచి కిందికి వెళ్ళి, మొదట దొరికిన stable option వాడండి.",
 table:{h:["Method","Finds by","Best for"],r:[["getByRole()","ARIA role + accessible name","buttons, links, headings, checkboxes"],["getByText()","visible text","messages, labels without role"],["getByLabel()","<label> text tied to an input","form fields"],["getByPlaceholder()","placeholder attribute","inputs without labels"],["locator()","CSS or XPath string","anything else, scoping containers"]]},
 qs:[
 {r:"01.22", q:"What are the different ways to locate web elements in Playwright?",
  a:"Built-in locators: `getByRole`, `getByText`, `getByLabel`, `getByPlaceholder`, `getByAltText`, `getByTitle`, `getByTestId`. Generic: `page.locator()` with CSS (`#id`, `.class`, `[attr=val]`) or XPath (`//tag[@attr]` or `xpath=`). Plus frames (`page.frameLocator('#f')` / `locator.contentFrame()`), filtering (`filter`, `has`, `hasText`, `hasNot`), combining (`and`, `or`) and position (`first`, `last`, `nth`).",
  te:"getBy* methods 7 ఉన్నాయి, ఇంకా locator() తో CSS/XPath. Filter, and/or, nth తో locator ని refine చేయవచ్చు."},
 {r:"02.1", q:"What is the difference between getByRole(), getByText(), getByLabel(), getByPlaceholder() and locator()?",
  a:"`getByRole('button', { name: 'Login' })` matches the accessibility role and accessible name — most robust. `getByText('Order placed')` matches visible text (substring, case-insensitive by default; `exact: true` for exact). `getByLabel('Email')` finds the input connected to a `<label>` or `aria-label`. `getByPlaceholder('Search')` uses the placeholder attribute. `locator('css or xpath')` takes any raw selector — flexible but tied to implementation.",
  te:"getByRole = element పాత్ర (button, link) + పేరు. getByText = కనిపించే text. getByLabel = label తో ఉన్న input. getByPlaceholder = input లోని hint text. locator() = CSS/XPath raw selector.",
  code:`await page.getByRole('button', { name: 'Login' }).click();
await expect(page.getByText('Epic sadface', { exact: false })).toBeVisible();
await page.getByLabel('Email').fill('qa@test.com');
await page.getByPlaceholder('Search products').fill('backpack');
await page.locator('[data-test="checkout"]').click();`,
  fu:"What is an accessible name? (text a screen reader announces: inner text, aria-label, or label)"},
 {r:"02.2", q:"How do you handle dynamic elements when their attributes or identifiers change frequently?",
  a:"1) Switch to user-facing locators (role + name). 2) Use regex or partial match for changing parts. 3) Ask developers for stable `data-testid` attributes (configure with `testIdAttribute` in config if they use `data-test`). 4) Use partial attribute CSS: `[id^=\"order-\"]`, `[class*=\"price\"]`. 5) Scope from a stable parent and filter by text. 6) Keep all locators in page objects so one fix updates every test.",
  te:"మారే attributes బదులు మారని వాటి మీద ఆధారపడండి — role, text, data-testid. Locators అన్నీ page object లో పెడితే ఒక చోట మార్చితే చాలు.",
  code:`// playwright.config.ts → use: { testIdAttribute: 'data-test' }
await page.getByTestId('login-button').click();
await page.locator('[id^="order-"]').first().click();`},
 {r:"02.3", q:"How do you locate an element relative to another element in Playwright?",
  a:"Chain from a parent, or filter a container by its child. Example: in a table, find the row containing 'Ravi' and click its Edit button. Parent: `locator('..')`. Layout pseudo-classes like `:right-of()` / `:near()` exist but are discouraged because they depend on screen layout.",
  te:"Parent element ని వెతికి, దాని లోపల child ని వెతకండి (chaining). Table లో 'Ravi' ఉన్న row తీసుకుని, అదే row లోని Edit button click చేయండి.",
  code:`const row = page.getByRole('row').filter({ hasText: 'Ravi' });
await row.getByRole('button', { name: 'Edit' }).click();

const card = page.locator('.inventory_item')
  .filter({ has: page.getByText('Bike Light') });
await card.getByRole('button', { name: 'Add to cart' }).click();`},
 {r:"02.4", q:"How do you use XPath in Playwright, and when would you prefer other locator strategies?",
  a:"Pass it to `locator()`: anything starting with `//` or `..` is treated as XPath, or prefix `xpath=`. Prefer other strategies almost always: XPath is long, breaks when DOM structure changes, cannot pierce shadow DOM, and is harder to read. Use XPath only when you must walk up/sideways in an ugly DOM with no role, text or test id.",
  te:"XPath ని locator('//...') తో వాడవచ్చు. కానీ DOM structure మారితే break అవుతుంది, shadow DOM లోకి వెళ్ళదు. వేరే option లేనప్పుడు మాత్రమే వాడండి.",
  code:`await page.locator('//button[text()="Login"]').click();
await page.locator('xpath=//td[text()="Ravi"]/following-sibling::td/button').click();
// Better:
await page.getByRole('row', { name: /Ravi/ }).getByRole('button').click();`},
 {r:"02.5", q:"How would you locate the 'Sell' option on Amazon and navigate through the page structure to locate 'Amazon Pay'?",
  a:"Inspect first, then scope: both are links in Amazon's top navigation bar, so locate the nav container, then each link by role and name with `exact: true` (many links contain 'Sell'). Assert the navigation by URL or heading. Mention real-world limits: Amazon changes its layout and shows CAPTCHAs to bots, so a test against a third-party site is a demo, not a stable CI test.",
  te:"మొదట DevTools లో inspect చేయండి. రెండూ top navigation bar లో links — ఆ nav container ని scope గా తీసుకుని, role + name (exact) తో వెతకండి.",
  code:`await page.goto('https://www.amazon.in');
const nav = page.getByRole('navigation').first();   // or the nav bar container you inspected
await nav.getByRole('link', { name: 'Sell', exact: true }).click();
await expect(page).toHaveURL(/sell/i);
await page.goBack();
await nav.getByRole('link', { name: 'Amazon Pay' }).click();
await expect(page).toHaveTitle(/Amazon Pay/i);`,
  fu:"What if 'Sell' appears twice? (scope to the container, exact: true, or filter)"}
 ],
 prac:["On saucedemo, click Add to cart for 'Sauce Labs Onesie' using filter + chaining.","Write the same locator three ways: getByRole, CSS, XPath. Explain which you'd keep.","Configure testIdAttribute: 'data-test' and log in with getByTestId only.","Find the price of 'Sauce Labs Bolt T-Shirt' relative to its name.","Make a strict-mode error, then fix it two ways."],
 rev:["7 getBy* methods + locator()","Role + accessible name","exact: true for text","Chaining and filter({ has })","XPath only as last resort","testIdAttribute in config"]
},

{id:4, t:"Browser Events, Tabs & Pop-ups", p:3,
 en:"New tabs, popups and JavaScript dialogs are events. Playwright tells you about them through `waitForEvent` and `page.on('dialog')`. The key rule: start waiting BEFORE the action that triggers the event.",
 te:"కొత్త tab, popup, alert — ఇవన్నీ events. Event ని పట్టుకోవాలంటే action (click) చేసే ముందే wait మొదలుపెట్టాలి.",
 flow:["Start waiting: context.waitForEvent('page')","Click the link that opens a tab","Await the promise → newPage","newPage.waitForLoadState()","Assert on newPage; switch back to page"],
 flowTe:"ముందు wait పెట్టండి → తర్వాత click → కొత్త tab object దొరుకుతుంది.",
 qs:[
 {r:"02.6", q:"How do you handle multiple tabs or popup windows in Playwright?",
  a:"Each tab is a `Page` object. Start waiting for the event, trigger it, then work with the new page object directly. No 'switchTo' is needed — you just call methods on whichever page variable you want.",
  te:"ప్రతి tab ఒక Page object. Selenium లాగా switchTo అవసరం లేదు — ఏ page variable మీద method call చేస్తే ఆ tab లో పని జరుగుతుంది.",
  code:`const pagePromise = context.waitForEvent('page');
await page.getByRole('link', { name: 'Twitter' }).click(); // opens new tab
const newPage = await pagePromise;
await newPage.waitForLoadState();
await expect(newPage).toHaveURL(/x\\.com|twitter\\.com/);
await newPage.close();
await expect(page).toHaveTitle('Swag Labs'); // back on the first tab`},
 {r:"02.7", q:"What is the purpose of context.waitForEvent('page') in Playwright?",
  a:"It returns a Promise that resolves with the next `Page` created anywhere in that browser context — a `target=_blank` link, `window.open`, or a page opened by another page. Use it to capture new tabs reliably.",
  te:"Context లో ఎక్కడైనా కొత్త page (tab) open అయితే దాన్ని పట్టుకుని ఇస్తుంది.",
  fu:"Why create the promise before the click? (the event can fire before the next line runs, and you'd miss it)"},
 {r:"02.8", q:"What is the difference between handling a new tab using page.waitForEvent('popup') and context.waitForEvent('page')?",
  a:"`page.waitForEvent('popup')` only fires for pages **opened by that specific page** (window.open, target=_blank). `context.waitForEvent('page')` fires for **any** new page in the context — including ones opened by other pages or by `context.newPage()`. Use popup when you know which page opens it; use context when you don't, or for multi-page flows.",
  te:"popup = ఈ page తెరిచిన tab మాత్రమే. context 'page' = context లో ఎవరు తెరిచినా పట్టుకుంటుంది.",
  code:`const popupPromise = page.waitForEvent('popup');
await page.getByText('Open help').click();
const popup = await popupPromise;`},
 {r:"02.9", q:"How do you switch between multiple pages or tabs within the same browser context?",
  a:"Keep each page in a variable and call methods on it. To find tabs you didn't capture, use `context.pages()` (array in open order). `page.bringToFront()` makes a tab active visually (useful for focus-dependent apps).",
  te:"ప్రతి tab ని variable లో పెట్టుకోండి. గుర్తు లేకపోతే context.pages() తో అన్ని tabs list వస్తుంది.",
  code:`const [first, second] = context.pages();
await second.bringToFront();
await second.getByRole('button', { name: 'Accept' }).click();
await first.bringToFront();`},
 {r:"02.10", q:"How do you handle browser alerts, confirmation dialogs and prompt dialogs in Playwright?",
  a:"By default Playwright **auto-dismisses** dialogs. To control them, register a handler before the action: `page.once('dialog', d => …)`. `d.type()` is alert/confirm/prompt/beforeunload, `d.message()` is the text, `d.accept(text?)` clicks OK (with prompt text), `d.dismiss()` clicks Cancel.",
  te:"Default గా Playwright dialogs ని dismiss చేస్తుంది. మనం accept/dismiss చేయాలంటే click కి ముందే page.once('dialog') handler పెట్టాలి.",
  code:`page.once('dialog', async d => {
  expect(d.type()).toBe('confirm');
  expect(d.message()).toContain('Delete this order?');
  await d.accept();            // or d.dismiss()
});
await page.getByRole('button', { name: 'Delete' }).click();

page.once('dialog', d => d.accept('Ravi'));   // prompt with text`,
  fu:"Why once and not on? (on keeps handling every later dialog too, which can hide bugs)"}
 ],
 prac:["Open a link with target=_blank, assert the new tab title, close it, assert the old tab.","Handle a confirm dialog with dismiss and check nothing was deleted.","Handle a prompt with text and check the page shows it.","Print the URLs of all pages in context.pages().","Explain popup vs context 'page' in Telugu in 30 seconds."],
 rev:["Wait BEFORE the click","Every tab = a Page object","popup = opened by this page","context 'page' = any new page","Dialogs auto-dismiss by default","page.once for one dialog"]
},

{id:5, t:"File Uploads & Downloads", p:3,
 en:"Uploads use `setInputFiles` on the file input (even if hidden) or the `filechooser` event. Downloads are captured with the `download` event, then checked by file name, size or content.",
 te:"Upload కి setInputFiles; download కి download event. File పేరు, content check చేసి validate చేస్తాం.",
 flow:["Start waiting: page.waitForEvent('download')","Click Export / Download","Await → download object","suggestedFilename() check","saveAs() / path() → read and validate content"],
 flowTe:"Download కూడా event — ముందు wait పెట్టి, తర్వాత click.",
 qs:[
 {r:"02.11", q:"How do you upload a file using Playwright? Write a sample automation script.",
  a:"Call `setInputFiles` on the `<input type=file>` locator. It accepts one path, an array for multiple files, a buffer object, or `[]` to clear. Then assert the app shows success.",
  te:"File input locator మీద setInputFiles(path) call చేయండి. చాలా files కి array, clear చేయాలంటే [].",
  code:`import path from 'path';
test('upload invoice', async ({ page }) => {
  await page.goto('/documents');
  await page.getByLabel('Upload file').setInputFiles(path.join(__dirname, 'data/invoice.pdf'));
  await page.getByRole('button', { name: 'Submit' }).click();
  await expect(page.getByText('invoice.pdf uploaded')).toBeVisible();
});
// multiple: setInputFiles(['a.pdf', 'b.pdf'])  · clear: setInputFiles([])`},
 {r:"02.12", q:"How do you handle file uploads when the application uses a hidden file input element?",
  a:"`setInputFiles` works on hidden inputs — target `input[type=file]` directly. If there is no input until a button is clicked (custom uploader), wait for the `filechooser` event and set files on it.",
  te:"Input hidden అయినా setInputFiles పని చేస్తుంది. Button click చేశాకే chooser వస్తే filechooser event వాడండి.",
  code:`await page.locator('input[type="file"]').setInputFiles('data/photo.png');

const chooserPromise = page.waitForEvent('filechooser');
await page.getByRole('button', { name: 'Browse' }).click();
const chooser = await chooserPromise;
await chooser.setFiles('data/photo.png');`},
 {r:"02.13", q:"How do you verify that a file has been successfully downloaded after clicking a button?",
  a:"Wait for the `download` event, trigger the click, then check `suggestedFilename()` and that `failure()` is null. Save it with `saveAs()` if you need it after the test.",
  te:"Download event తో file object తీసుకుని, file పేరు సరిగా ఉందో, failure లేదో check చేయండి.",
  code:`const downloadPromise = page.waitForEvent('download');
await page.getByRole('button', { name: 'Export CSV' }).click();
const download = await downloadPromise;
expect(download.suggestedFilename()).toBe('orders.csv');
expect(await download.failure()).toBeNull();
await download.saveAs('downloads/' + download.suggestedFilename());`},
 {r:"02.14", q:"How do you capture the downloaded file and validate its name or contents?",
  a:"Get the temp path with `await download.path()` (or `saveAs`), read it with Node's `fs`, and assert on content: header row, row count, a known value. For Excel use a library like `xlsx`; for PDF, `pdf-parse`.",
  te:"Download అయిన file path తీసుకుని fs తో చదివి, లోపల header, rows, values check చేయండి.",
  code:`import fs from 'fs';
const filePath = await download.path();
const text = fs.readFileSync(filePath, 'utf-8');
const lines = text.trim().split('\\n');
expect(lines[0]).toBe('Order ID,Customer,Amount');
expect(lines.length - 1).toBe(25);          // 25 data rows
expect(text).toContain('ORD-1001');`},
 {r:"02.15", q:"How would you design a Playwright test to upload 50 files efficiently using parallel execution and workers? (also 04.4)",
  a:"Make it data-driven: read the 50 files, generate one test per file, and let workers run them in parallel (`fullyParallel: true` or `test.describe.configure({ mode: 'parallel' })`). Each test must be independent: unique names, its own logged-in session (storageState), no shared state. If the app supports multi-select, also keep one test that uploads all files at once. For speed, upload via API where the UI flow isn't what you're testing.",
  te:"50 files కి 50 tests loop తో generate చేసి, workers తో ఒకేసారి run చేయండి. ప్రతి test independent గా ఉండాలి — unique పేర్లు, shared data లేకుండా.",
  code:`import fs from 'fs';
const files = fs.readdirSync('test-data/uploads');
test.describe.configure({ mode: 'parallel' });
for (const file of files) {
  test('upload ' + file, async ({ page }) => {
    await page.goto('/documents');
    await page.locator('input[type="file"]').setInputFiles('test-data/uploads/' + file);
    await expect(page.getByText(file + ' uploaded')).toBeVisible();
  });
}
// npx playwright test upload.spec.ts --workers=5`}
 ],
 prac:["Upload one file and then clear the input with [].","Upload 3 files in one setInputFiles call.","Use the filechooser event on a custom 'Browse' button.","Download a CSV, assert its file name and header row.","Generate 10 upload tests from a folder and run with --workers=4."],
 rev:["setInputFiles works on hidden inputs","filechooser for custom buttons","download event before click","suggestedFilename / path / saveAs","fs to validate content","Data-driven loop + parallel"]
},

{id:6, t:"Assertions & Validation", p:3,
 en:"Assertions decide pass or fail. Playwright's web-first assertions (`await expect(locator)…`) retry until the condition is true or the timeout (5 s default) ends — that is what removes most flakiness.",
 te:"Assertion = expected result vs actual result check. Playwright assertions condition నిజం అయ్యే వరకు (5 seconds వరకు) మళ్ళీ మళ్ళీ check చేస్తాయి.",
 flow:["await expect(locator).toHaveText('Done')","Read element now","Matches? → pass","No → wait a little, read again","Timeout (5 s)? → fail with clear message"],
 flowTe:"Retry loop వల్ల page కొంచెం late గా load అయినా test fail కాదు.",
 table:{h:["Assertion","Checks","Example"],r:[["toBeVisible()","element visible","button shown"],["toHaveText()","full text (or regex)","'Thank you for your order!'"],["toContainText()","part of text","contains 'Thank you'"],["toHaveTitle()","page <title>","'Swag Labs'"],["toHaveURL()","page URL","/inventory/"],["toHaveCount()","number of matches","6 items"],["toHaveValue()","input value","'standard_user'"],["toBeEnabled() / toBeChecked()","state","checkbox ticked"]]},
 qs:[
 {r:"02.16", q:"What are assertions in Playwright, and where do you use them in your automation scripts?",
  a:"An assertion compares actual vs expected and fails the test if they differ. Use them after every meaningful step: after login (URL/heading), after add-to-cart (badge count), after checkout (confirmation text), after an API call (status and body), and for negative cases (error message visible).",
  te:"ప్రతి ముఖ్యమైన step తర్వాత result check చేయాలి — login తర్వాత URL, cart తర్వాత count, checkout తర్వాత message.",
  fu:"What's a soft assertion? (`expect.soft()` records a failure but continues the test)"},
 {r:"02.17", q:"What are the different assertion methods available in Playwright?",
  a:"**Locator:** toBeVisible, toBeHidden, toBeAttached, toBeEnabled, toBeDisabled, toBeChecked, toBeEditable, toBeFocused, toHaveText, toContainText, toHaveValue, toHaveAttribute, toHaveClass, toHaveCSS, toHaveCount, toBeInViewport. **Page:** toHaveTitle, toHaveURL, toHaveScreenshot. **API response:** toBeOK. **Generic (no retry):** toBe, toEqual, toContain, toBeTruthy, toBeGreaterThan, toMatch. Modifiers: `.not`, `expect.soft`, `expect.poll`, custom `timeout`.",
  te:"Locator, page, API response కి web-first assertions; normal values కి generic assertions (toBe, toEqual)."},
 {r:"02.18", q:"What is the difference between toHaveText(), toContainText(), toHaveTitle() and toBeVisible()?",
  a:"`toHaveText` — element text must match fully (string or regex; whitespace normalised). `toContainText` — text must include the substring. `toHaveTitle` — checks the page's `<title>` (called on `page`, not a locator). `toBeVisible` — element is present and visible, ignores text.",
  te:"toHaveText = పూర్తి text match. toContainText = కొంత text ఉంటే చాలు. toHaveTitle = page title. toBeVisible = కనిపిస్తుందా లేదా.",
  code:`await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');
await expect(page.locator('.complete-header')).toContainText('Thank you');
await expect(page).toHaveTitle('Swag Labs');
await expect(page.getByRole('button', { name: 'Back Home' })).toBeVisible();`},
 {r:"02.19", q:"What is the difference between Playwright's auto-retrying assertions and generic assertions?",
  a:"Auto-retrying (web-first) assertions take a locator or page and are **awaited**: they re-check until pass or timeout. Generic assertions take a plain value and check **once**. `expect(await loc.textContent()).toBe('1')` reads once and can fail on timing; `await expect(loc).toHaveText('1')` retries. For non-DOM conditions that need retry, use `expect.poll()` or `expect().toPass()`.",
  te:"Web-first assertions retry చేస్తాయి (await అవసరం). Generic assertions ఒక్కసారే check చేస్తాయి. Page values కి ఎప్పుడూ web-first వాడండి.",
  code:`// ❌ one-time read, flaky
expect(await page.locator('.badge').textContent()).toBe('1');
// ✅ retries
await expect(page.locator('.badge')).toHaveText('1');
// ✅ retry any value
await expect.poll(async () => (await request.get('/api/orders/1')).status()).toBe(200);`},
 {r:"03.1", q:"How do you verify that an element is not present in the DOM? (same idea as 01.20)",
  a:"`await expect(locator).toHaveCount(0)` or `await expect(locator).not.toBeAttached()`. Both retry until the element is gone. `toBeHidden()` also passes when invisible, so it doesn't prove absence.",
  te:"DOM లో లేదని prove చేయడానికి toHaveCount(0) లేదా not.toBeAttached().",
  code:`await page.getByRole('button', { name: 'Remove' }).click();
await expect(page.locator('.shopping_cart_badge')).toHaveCount(0);`},
 {r:"03.2", q:"How do you validate search results displayed on a web page using Playwright?",
  a:"Check three things: results exist (count > 0 or exact), every result matches the keyword, and the empty state for a no-match search. Wait for results with a web-first assertion before reading all texts.",
  te:"Results వచ్చాయా, ప్రతి result లో keyword ఉందా, ఏమీ లేకపోతే 'No results' message వస్తుందా — మూడు check చేయండి.",
  code:`await page.getByPlaceholder('Search').fill('laptop');
await page.keyboard.press('Enter');
const results = page.getByTestId('result-title');
await expect(results.first()).toBeVisible();
const titles = await results.allTextContents();
expect(titles.length).toBeGreaterThan(0);
for (const t of titles) expect(t.toLowerCase()).toContain('laptop');`}
 ],
 prac:["Assert checkout confirmation with toHaveText and toContainText.","Rewrite a generic textContent assertion as a web-first one.","Use expect.soft for 3 checks on the cart page.","Prove the cart badge is not in the DOM after removing items.","Validate that sorting 'Price (low to high)' gives ascending prices."],
 rev:["Web-first = await + retry","Generic = one check","toHaveText vs toContainText","toHaveTitle on page","toHaveCount(0) for absence","expect.soft, expect.poll"]
}
);
