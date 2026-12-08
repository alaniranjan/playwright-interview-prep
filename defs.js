/* Full definitions for every block in each chapter's animated flow (same order as CH[i].flow). [name, English definition, Telugu, example] */
window.FD = {
1:[
 ["Context","Context is the first 10 seconds of your answer: which company, which product, which users. It tells the interviewer what world your experience comes from, so every later detail makes sense.","Context అంటే మీ answer లో మొదటి 10 seconds — ఏ company, ఏ product, ఎవరు వాడతారు. దీని వల్ల తర్వాత మీరు చెప్పే ప్రతి విషయం interviewer కి అర్థమవుతుంది.","\"I work at Honebi, a retail-tech company; I test our POS billing system used in stores.\""],
 ["Role","Role is what YOU own, not what the team did. Name the modules, the type of testing and the decisions that were yours.","Role అంటే team కాదు, మీరు స్వయంగా చూసుకునే పని — ఏ modules, ఏ testing, ఏ నిర్ణయాలు మీవి.","\"I own order-placement testing and its Playwright automation.\""],
 ["Action","Action is how you did the work: the tools, framework pieces and techniques. Be specific — a named fixture or locator strategy beats a list of tool names.","Action అంటే పని ఎలా చేశారు — tools, framework, techniques. Tools list కాకుండా నిజంగా చేసిన పని చెప్పండి.","\"I used storageState to reuse login and API calls to create test orders.\""],
 ["Result","Result is the measurable outcome: number of tests, run time, bugs caught, time saved. Numbers make a story believable.","Result అంటే కొలవగల ఫలితం — ఎన్ని tests, ఎంత సమయం, ఎన్ని bugs, ఎంత time ఆదా.","\"Regression went from 90 to 35 minutes with 4 workers.\""],
 ["Learning","Learning closes the answer: what you'd improve next or what the experience taught you. It shows growth and invites a good follow-up.","Learning అంటే తర్వాత ఏమి మెరుగుపరుస్తారు, ఏమి నేర్చుకున్నారు — మీ growth చూపిస్తుంది.","\"Next I want to add visual regression for the billing screen.\""]
],
2:[
 ["Your test code","The spec file you write in TypeScript or JavaScript. It only describes what to do (go to a page, click, assert); it never talks to the browser directly.","మీరు TS/JS లో రాసే spec file. ఇది ఏమి చేయాలో మాత్రమే చెబుతుంది — browser తో నేరుగా మాట్లాడదు.","test('login', async ({ page }) => { … })"],
 ["Test runner","@playwright/test finds your spec files, starts worker processes, creates fixtures like page for each test, runs hooks, retries failures and writes reports.","Test runner = spec files వెతికి, workers start చేసి, ప్రతి test కి page వంటి fixtures ఇచ్చి, retries చేసి, report రాసే engine.","npx playwright test --workers=4"],
 ["Client library","The Playwright API your code calls — page.click, locator.fill, expect. Each call becomes a message, and you get back a Promise that resolves when the browser has finished.","మీ code call చేసే Playwright API (page.click, expect). ప్రతి call ఒక message గా వెళ్తుంది; పని అయ్యాక Promise resolve అవుతుంది.","await page.getByRole('button', { name: 'Login' }).click()"],
 ["WebSocket","One persistent two-way connection between client and server. Commands go out and events (popup, dialog, download) come back on the same pipe, with no new HTTP request per step — that is why Playwright is fast.","Client, server మధ్య ఒకే open connection. Commands వెళ్తాయి, events తిరిగి వస్తాయి — ప్రతి step కి కొత్త HTTP request లేదు, అందుకే fast.","Selenium: HTTP per command · Playwright: one WebSocket"],
 ["Playwright server","A Node.js driver process that receives commands, runs actionability checks (attached, visible, stable, enabled) and translates each command into the browser's own protocol.","Commands తీసుకుని, element ready అయిందో check చేసి, browser కి అర్థమయ్యే protocol లోకి మార్చే Node.js process.","Actionability: attached → visible → stable → enabled"],
 ["Browsers","Chromium is driven via the Chrome DevTools Protocol; Firefox and WebKit use lightly patched builds downloaded by npx playwright install. One test runs on all three engines.","Chromium ని CDP తో, Firefox/WebKit ని patched builds తో నడుపుతుంది. ఒకే test మూడు engines లో run అవుతుంది.","npx playwright install"]
],
3:[
 ["Need an element","Every action starts by describing which element you mean. A good description survives redesigns; a bad one breaks when a class name changes.","ప్రతి action ముందు ఏ element కావాలో చెప్పాలి. మంచి locator UI మారినా పని చేస్తుంది.","Which button? The one named 'Login'."],
 ["getByRole","Finds an element by its ARIA role (button, link, textbox, heading) and accessible name — exactly how users and screen readers see it. First choice for almost everything clickable.","Element పాత్ర (button, link) + దాని పేరుతో వెతుకుతుంది — user చూసినట్టే. Click చేసే వాటికి మొదటి choice.","page.getByRole('button', { name: 'Login' })"],
 ["getByLabel / Placeholder","Finds form inputs by their visible <label> text or by the placeholder hint inside the box. Best for login and checkout forms.","Form inputs ని label text లేదా placeholder hint తో వెతుకుతుంది — login, checkout forms కి బాగుంటుంది.","page.getByLabel('Email') · page.getByPlaceholder('Username')"],
 ["getByText","Finds an element by its visible text — good for messages, headings and labels without a role. Substring and case-insensitive by default; exact: true for an exact match.","కనిపించే text తో వెతుకుతుంది — messages, headings కి. Default గా partial match; exact: true తో exact.","page.getByText('Order placed')"],
 ["getByTestId","Finds an element by a data-testid attribute that developers add only for tests. Very stable because it never changes with design; set testIdAttribute in config if your app uses data-test.","Developers tests కోసమే పెట్టే data-testid తో వెతుకుతుంది — design మారినా మారదు.","page.getByTestId('cart-count')"],
 ["CSS / XPath","Raw selectors through page.locator(). Flexible but tied to implementation: they break when DOM structure or classes change. XPath also can't pierce shadow DOM. Use last.","locator() తో CSS/XPath. ఏదైనా వెతకగలదు కానీ DOM మారితే break అవుతుంది. చివరి option.","page.locator('#checkout') · page.locator('//button')"]
],
4:[
 ["Start waiting","Create the wait promise BEFORE the action. The new page can open within milliseconds of the click; if you start waiting after, you may miss the event.","Click కి ముందే wait promise create చేయాలి. తర్వాత wait పెడితే event miss అవ్వచ్చు.","const pagePromise = context.waitForEvent('page');"],
 ["Click the link","The action that opens the tab: a target=_blank link, a window.open button, or an OAuth login. Playwright auto-waits for it to be clickable.","కొత్త tab open చేసే action — target=_blank link లేదా window.open button.","await page.getByRole('link', { name: 'Help' }).click();"],
 ["Await → newPage","Awaiting the promise gives you a Page object for the new tab. There is no 'switchTo' — you simply use this variable.","Promise await చేస్తే కొత్త tab కి Page object వస్తుంది. switchTo అవసరం లేదు — ఆ variable వాడితే చాలు.","const newPage = await pagePromise;"],
 ["waitForLoadState","A brand-new tab may still be loading. waitForLoadState() waits for the 'load' event (or 'domcontentloaded') before you start asserting.","కొత్త tab ఇంకా load అవుతూ ఉండొచ్చు — load పూర్తయ్యే వరకు wait చేస్తుంది.","await newPage.waitForLoadState();"],
 ["Assert & switch back","Assert on newPage, then keep using the original page variable to continue. Close extra tabs you opened so they don't leak into later steps.","newPage మీద assert చేసి, పాత page variable తో కొనసాగండి. అవసరం లేని tabs close చేయండి.","await expect(newPage).toHaveTitle(/Help/); await newPage.close();"]
],
5:[
 ["Start waiting","Begin waiting for the download event before clicking, exactly like new tabs — the download can start instantly.","Click కి ముందే download event కోసం wait మొదలుపెట్టాలి.","const dlPromise = page.waitForEvent('download');"],
 ["Click Download","Trigger the export: a button, a link or a menu item. Playwright captures the file instead of letting the browser show a save dialog.","Download button click చేయండి — Playwright file ని పట్టుకుంటుంది, save dialog రాదు.","await page.getByRole('button', { name: 'Export CSV' }).click();"],
 ["Download object","Awaiting the promise gives a Download object with the file name, its temp path and any failure reason.","Promise await చేస్తే Download object వస్తుంది — file పేరు, temp path, failure ఉంటే దాని కారణం.","const download = await dlPromise;"],
 ["Check file name","suggestedFilename() is the name the server proposed. Assert it to prove the right report was downloaded, and check failure() is null.","suggestedFilename() తో సరైన file వచ్చిందో check చేయండి; failure() null గా ఉండాలి.","expect(download.suggestedFilename()).toBe('orders.csv');"],
 ["Read & validate","saveAs() keeps the file; path() gives the temp copy. Read it with Node's fs and assert real content: header row, row count, a known value.","saveAs() తో save, path() తో temp file. fs తో చదివి header, rows, values check చేయండి.","fs.readFileSync(await download.path(), 'utf-8')"]
],
6:[
 ["Web-first assertion","await expect(locator).toHaveText(...) takes a locator, not a value, so Playwright can re-read the page until the condition is true.","expect కి value కాదు, locator ఇస్తాం — అందుకే Playwright page ని మళ్ళీ మళ్ళీ చదవగలదు.","await expect(page.locator('.badge')).toHaveText('1');"],
 ["Read the element","Playwright finds the element and reads its current text, visibility or attribute right now.","Element ని ఇప్పుడు వెతికి దాని text/visibility చదువుతుంది.","current text = '0'"],
 ["Matches → pass","If the actual value already matches the expected one, the assertion passes immediately — no waiting at all.","Value వెంటనే match అయితే assertion వెంటనే pass — wait లేదు.","'1' === '1' ✓"],
 ["Retry","If it doesn't match yet (data still loading), Playwright waits a short interval and reads again — this retry loop is what removes most flakiness.","Match కాకపోతే కొంచెం ఆగి మళ్ళీ చదువుతుంది — ఈ retry వల్లే flaky tests తగ్గుతాయి.","read '0' → wait → read '1' ✓"],
 ["Timeout → fail","After the expect timeout (5 s by default) it fails with a clear message showing expected vs received value and the locator.","5 seconds తర్వాత కూడా match కాకపోతే expected vs received తో స్పష్టమైన error ఇస్తుంది.","expect: { timeout: 5000 } in config"]
],
7:[
 ["page.click()","An action call. Before clicking, Playwright runs actionability checks and retries them until they pass or the action times out.","Click చేసే ముందు Playwright కొన్ని checks చేస్తుంది, pass అయ్యే వరకు retry చేస్తుంది.","await page.getByRole('button', { name: 'Pay' }).click();"],
 ["Attached","The element must exist in the DOM. If the page is still rendering it, Playwright keeps waiting.","Element DOM లో ఉండాలి. ఇంకా render కాకపోతే wait చేస్తుంది.","DOM contains the button"],
 ["Visible","The element must have a non-empty size and not be hidden by CSS (display:none, visibility:hidden).","Element కనిపించాలి — size ఉండాలి, CSS తో hide కాకూడదు.","not display:none"],
 ["Stable","The element must stop moving — two animation frames with the same position — so the click lands where intended.","Element కదలడం ఆగాలి (animation అయిపోవాలి), అప్పుడే click సరైన చోట పడుతుంది.","no slide-in animation running"],
 ["Enabled & receives events","The element must not be disabled, and no other element (overlay, spinner, modal) may cover the click point.","Element disable కాకూడదు, దాని మీద ఇంకో element (overlay, spinner) ఉండకూడదు.","'element intercepts pointer events' = something covers it"],
 ["Click ✓","All checks pass → Playwright clicks. If they never pass, the action times out with a message naming the check that failed.","అన్ని checks pass అయితే click. కాకపోతే ఏ check fail అయిందో చెప్పే error.","actionTimeout in config"]
],
8:[
 ["Read config","playwright.config.ts sets testDir, timeouts, retries, workers, reporters, shared use options (baseURL, trace) and projects (browsers).","Config file — test folder, timeouts, retries, workers, reports, baseURL, browsers అన్నీ ఇక్కడే.","export default defineConfig({ … })"],
 ["Collect specs","The runner scans testDir for files matching *.spec.ts / *.test.ts and lists every test, applying --grep and --project filters.","testDir లో spec files వెతికి, grep/project filters ప్రకారం tests list చేస్తుంది.","npx playwright test --grep @smoke"],
 ["Start workers","Worker processes start (one browser each). Test files, or individual tests with fullyParallel, are handed out to them.","Workers (ప్రతి దానికి ఒక browser) start అవుతాయి; tests వాటికి పంచుతారు.","workers: 4"],
 ["Hooks","beforeAll runs once per worker, then beforeEach → test → afterEach for every test, and afterAll at the end.","beforeAll worker కి ఒకసారి; ప్రతి test కి beforeEach → test → afterEach; చివర afterAll.","test.beforeEach(async ({ page }) => page.goto('/'))"],
 ["Fixtures","Each test asks for fixtures by name; the runner sets them up before, hands them in, and tears them down after use().","Test అడిగిన fixtures ని ముందు setup చేసి ఇస్తుంది, use() తర్వాత clean చేస్తుంది.","async ({ page, loginPage }) => { … }"],
 ["Reporters","After the run, reporters write results: list in the terminal, HTML report, JUnit XML for CI, Allure for history.","Run అయ్యాక reports — terminal, HTML, JUnit (CI కి), Allure.","reporter: [['html'], ['allure-playwright']]"]
],
9:[
 ["Test suite","All the tests you want to run — the work to be shared out.","Run చేయాల్సిన మొత్తం tests.","200 tests in 25 spec files"],
 ["Split across workers","The runner distributes files (or tests, with fullyParallel) to N workers that run at the same time.","Runner tests ని N workers కి పంచుతుంది — అవి ఒకేసారి run అవుతాయి.","--workers=4 → ~4× faster"],
 ["Own browser","Each worker is a separate OS process with its own browser instance, so a crash in one doesn't affect others.","ప్రతి worker వేరే process, దాని సొంత browser — ఒకటి crash అయినా మిగతావి ఆగవు.","testInfo.workerIndex"],
 ["Own context","Each test gets a fresh browser context — no shared cookies or storage — so tests can run in any order.","ప్రతి test కి కొత్త context — cookies, login పంచుకోవు, కాబట్టి ఏ order లో అయినా run అవుతాయి.","context = incognito window"],
 ["Merged report","Results from all workers (and shards) are combined into one report.","అన్ని workers results ఒకే report లో కలుస్తాయి.","npx playwright merge-reports ./blob-reports"]
],
10:[
 ["Test fails","Start from the failure, not from guessing. Note the test name, the line and the error type.","Guess చేయకుండా fail నుండి మొదలుపెట్టండి — test పేరు, line, error type.","TimeoutError: locator.click: Timeout 30000ms exceeded"],
 ["Error + screenshot","The HTML report shows the error, the failing line, the screenshot at failure and the video if enabled.","HTML report లో error, fail అయిన line, screenshot, video కనిపిస్తాయి.","npx playwright show-report"],
 ["Open the trace","Trace Viewer replays every action with DOM snapshots before/after, network calls, console logs and source — like a recording of the test.","Trace Viewer ప్రతి action ని DOM, network, console తో replay చేస్తుంది — test యొక్క recording లాంటిది.","npx playwright show-trace trace.zip"],
 ["Reproduce","Run it yourself in headed mode, the Inspector (--debug) or UI mode to watch it fail live.","--headed, --debug, --ui తో మీరే run చేసి fail ని live గా చూడండి.","npx playwright test cart.spec.ts --ui"],
 ["Find the cause","Classify it: broken locator, timing/wait, test data, environment, or a real app bug.","కారణం: locator, timing, data, environment, లేదా నిజమైన bug — ఏదో కనుక్కోండి.","Same step fails in many tests → app or env issue"],
 ["Fix + repeat","Fix the cause (not with a sleep), then prove stability by running it many times.","కారణాన్ని fix చేసి (sleep కాదు), చాలా సార్లు run చేసి stable అని prove చేయండి.","npx playwright test --repeat-each=10"]
],
11:[
 ["tests/","Spec files that describe WHAT to test as user stories. They call page objects and fixtures, never raw selectors.","ఏమి test చేయాలో చెప్పే spec files. Page objects, fixtures వాడతాయి, raw selectors కాదు.","tests/ui/checkout.spec.ts"],
 ["fixtures/","test.extend definitions that hand ready objects to tests — page objects, logged-in pages, API clients.","Tests కి ready objects ఇచ్చే test.extend — page objects, logged-in page.","fixtures/index.ts"],
 ["pages/","Page Object Model classes: one per page, holding locators as readonly fields and user actions as methods — the HOW.","ప్రతి page కి ఒక class — readonly locators, user actions methods. ఇది 'ఎలా'.","pages/LoginPage.ts"],
 ["utils/","Shared helpers: API client wrappers, data generators, date and string helpers.","Common helpers — API client, data generators, date helpers.","utils/apiClient.ts"],
 ["test-data/","Static JSON data plus .env files per environment; secrets come from CI, never from git.","JSON data, environment కి .env files; passwords CI నుంచి, git లో కాదు.","test-data/users.json · .env.stg"],
 ["Config → CI","playwright.config.ts ties it together (projects, reporters, baseURL) and the CI pipeline runs it on every change.","Config అన్నింటినీ కలుపుతుంది; CI ప్రతి మార్పుకి run చేస్తుంది.","Jenkinsfile / GitHub Actions"]
],
12:[
 ["Call async function","Calling an async function starts it running immediately.","Async function call చేయగానే అది run అవ్వడం మొదలవుతుంది.","const p = page.goto('/');"],
 ["Promise (pending)","It immediately returns a Promise in the pending state — a receipt for a value that will arrive later.","వెంటనే pending Promise ఇస్తుంది — తర్వాత వచ్చే value కి receipt.","Promise { <pending> }"],
 ["await pauses","await pauses only the current async function until the Promise settles; the rest of JavaScript keeps running.","await ప్రస్తుత function ని మాత్రమే ఆపుతుంది; మిగతా JS ఆగదు.","await page.goto('/');"],
 ["Fulfilled / rejected","The Promise either fulfils with a value or rejects with an error. await returns the value or throws the error.","Promise value తో fulfil అవుతుంది లేదా error తో reject. await value ఇస్తుంది లేదా error throw చేస్తుంది.","const title = await page.title();"],
 ["Next line / catch","Execution continues on the next line; wrap in try/catch to handle a rejection.","తర్వాతి line run అవుతుంది; error ని try/catch తో పట్టుకోవచ్చు.","try { await x() } catch (e) { … }"]
],
13:[
 ["Arrange","Set up the starting state: open the page, prepare data (ideally via API), log in.","Starting state — page open, data ready (API తో), login.","await page.goto('/');"],
 ["Act","Do what the user does: fill, click, upload, select — with user-facing locators.","User లాగా action — fill, click, upload.","await page.getByRole('button', { name: 'Login' }).click();"],
 ["Wait","Wait on a real signal (event, response, URL), never a fixed sleep.","నిజమైన signal కోసం wait — event, response, URL; sleep కాదు.","await page.waitForURL('**/inventory.html');"],
 ["Assert","Check the result with web-first assertions that retry.","Result ని retry చేసే assertions తో check.","await expect(page.getByText('Products')).toBeVisible();"],
 ["Clean up","Close extra pages, delete created data, leave nothing for the next test.","Extra tabs close, create చేసిన data delete — తర్వాతి test కి ఏమీ మిగలకూడదు.","await newTab.close();"]
],
14:[
 ["Build request","Choose the HTTP method, URL, headers (auth, content-type) and JSON body.","HTTP method, URL, headers, JSON body సిద్ధం చేయడం.","{ data: { firstname: 'Ravi' } }"],
 ["Send","Playwright's request fixture (APIRequestContext) sends it — no browser needed.","request fixture తో పంపడం — browser అవసరం లేదు.","await request.post('/booking', { data })"],
 ["Receive response","You get an APIResponse with status, headers and body.","Status, headers, body ఉన్న response వస్తుంది.","res.status() · res.headers() · await res.json()"],
 ["Assert status + headers","Check the status code and headers first — they tell you if the call worked.","ముందు status code, headers check — call పని చేసిందో తెలుస్తుంది.","expect(res.status()).toBe(201)"],
 ["Assert body","Parse the JSON and assert fields, types and shape (schema).","JSON parse చేసి fields, types, schema check.","expect(body).toMatchObject({ firstname: 'Ravi' })"],
 ["Chain","Use a value from this response (like an id) in the next call: create → get → update → delete.","ఈ response లోని id ని next call లో వాడటం — create → get → update → delete.","request.get('/booking/' + body.bookingid)"]
],
15:[
 ["Feature file","Plain-English Gherkin scenarios (Given/When/Then) that business, dev and QA all read.","అందరికీ అర్థమయ్యే English లో Gherkin scenarios.","Feature: Login"],
 ["Step definitions","Code functions matched to each Gherkin step by text or Cucumber Expressions.","ప్రతి Gherkin step కి match అయ్యే code function.","@When(\"I log in as {string}\")"],
 ["Page objects","Steps call page-object methods, so locators live in one place.","Steps page object methods ని call చేస్తాయి — locators ఒకే చోట.","loginPage.login(user, pass)"],
 ["Driver","WebDriver (Selenium) or Playwright performs the actual browser actions.","Selenium WebDriver లేదా Playwright browser లో పని చేస్తుంది.","driver.findElement(By.id(\"login\"))"],
 ["Browser","The real browser where the scenario runs.","Scenario run అయ్యే browser.","Chrome / Firefox"],
 ["Report","Results per scenario and step in Extent, Allure or Cucumber HTML.","ప్రతి scenario, step result report లో.","plugin = {\"html:target/cucumber.html\"}"]
],
16:[
 ["Update main","Start from the latest code so your branch doesn't begin out of date.","తాజా code తో మొదలుపెట్టండి.","git checkout main && git pull"],
 ["New branch","Create a feature branch per task, named with the ticket id.","ప్రతి task కి కొత్త branch, ticket id తో.","git checkout -b feature/PROJ-123-cart"],
 ["Commit","Stage the files you changed and commit with a clear message.","మార్చిన files add చేసి, స్పష్టమైన message తో commit.","git add . && git commit -m \"PROJ-123: cart tests\""],
 ["Push","Send your branch to GitHub; -u links it for future pushes.","Branch ని GitHub కి పంపడం.","git push -u origin feature/PROJ-123-cart"],
 ["Pull request","Open a PR: reviewers comment, CI runs the tests, you fix feedback.","PR open — review, CI tests, feedback fix.","Review + green CI"],
 ["Merge","When approved and green, merge into main and delete the branch.","Approve అయ్యి CI pass అయితే merge, branch delete.","Squash and merge"]
],
17:[
 ["Trigger","A push, a pull request or a nightly timer starts the pipeline.","Push, PR, లేదా nightly timer pipeline ని start చేస్తుంది.","triggers { cron('H 1 * * *') }"],
 ["Checkout","Jenkins clones the exact commit to test.","Jenkins ఆ commit code ని తెచ్చుకుంటుంది.","checkout scm"],
 ["Install","npm ci installs exact dependency versions; Playwright browsers come from install or the official Docker image.","npm ci తో exact versions; browsers install లేదా Docker image.","npm ci && npx playwright install --with-deps"],
 ["Run tests","Tests run headless with CI settings: retries, workers, environment and shards.","CI settings తో tests run — retries, workers, env.","ENV=stg npx playwright test"],
 ["Publish reports","HTML, JUnit and Allure reports plus traces are published as build artifacts.","HTML, JUnit, Allure reports, traces publish.","publishHTML · junit · allure"],
 ["Notify","The team gets the result in Slack or email with a link to the report.","Slack/email లో result + report link.","slackSend(message: 'Regression: 2 failed')"]
],
18:[
 ["Refinement","QA asks questions early and makes acceptance criteria testable.","ముందుగానే questions అడిగి acceptance criteria స్పష్టం చేయడం.","\"What happens if the coupon is expired?\""],
 ["Sprint planning","QA estimates testing and automation effort as part of each story.","ప్రతి story కి testing, automation effort estimate.","Story points include testing"],
 ["Development","Test cases are written and automation starts while developers build.","Developers build చేస్తుండగానే test cases, automation.","Shift-left testing"],
 ["Testing","Functional tests on the new story plus regression on what it could affect.","కొత్త story test + ప్రభావితమయ్యే areas regression.","Impact-based regression"],
 ["Review / demo","The team shows working software to stakeholders; QA confirms acceptance.","Stakeholders కి demo; QA acceptance confirm.","Sprint review"],
 ["Retro","The team discusses what to keep and improve, including flaky tests and process gaps.","ఏది బాగుంది, ఏది మెరుగుపరచాలి — flaky tests కూడా.","Action items for next sprint"]
],
19:[
 ["User question","The question in plain language.","User అడిగిన ప్రశ్న.","\"What is our refund policy?\""],
 ["Embed","An embedding model turns the question into a vector — a list of numbers that captures its meaning.","Embedding model ప్రశ్నని అర్థాన్ని పట్టుకునే numbers (vector) గా మారుస్తుంది.","[0.12, -0.48, 0.91, …]"],
 ["Vector search","The vector database finds the stored chunks whose vectors are closest in meaning.","Vector DB అర్థం దగ్గరగా ఉన్న document chunks వెతుకుతుంది.","top-k similar chunks"],
 ["Add context","The best chunks are inserted into the prompt as context.","దొరికిన chunks ని prompt లో context గా పెడతారు.","\"Use these sources to answer…\""],
 ["LLM answers","The LLM writes the answer grounded in those chunks, which reduces hallucination.","ఆ chunks ఆధారంగా LLM answer రాస్తుంది — hallucination తగ్గుతుంది.","grounded answer"],
 ["Answer + sources","The answer is returned with citations so users and testers can check it.","Answer తో పాటు sources — check చేయడానికి.","Test: is every claim in the sources?"]
]
};
