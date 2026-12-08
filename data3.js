CH.push(
{id:13, t:"Practical Playwright Coding Scenarios", p:3,
 en:"Live-coding rounds ask for short, complete scripts. Write them with user-facing locators, web-first assertions and no sleeps — and say each step aloud while typing.",
 te:"Coding round లో చిన్న, పూర్తి scripts రాయాలి. Type చేస్తూ ప్రతి step ఎందుకో చెప్పండి.",
 flow:["Arrange · goto page, test data","Act · fill, click, upload","Wait · on event or response","Assert · web-first expect","Clean up · close extra pages"],
 flowTe:"Arrange → Act → Wait → Assert → Clean — ప్రతి script ఈ shape లో.",
 qs:[
 {r:"05.11", q:"Write a basic Playwright test script to automate a login page, including entering credentials and validating successful login.",
  a:"Cover the happy path and one negative case; read credentials from env in real projects.",
  te:"Valid login → inventory page; invalid login → error message. రెండూ రాయండి.",
  code:`import { test, expect } from '@playwright/test';
test.describe('Login', () => {
  test.beforeEach(async ({ page }) => { await page.goto('https://www.saucedemo.com'); });

  test('valid user logs in', async ({ page }) => {
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL(/inventory\\.html/);
    await expect(page.getByText('Products')).toBeVisible();
  });

  test('locked user sees error', async ({ page }) => {
    await page.getByPlaceholder('Username').fill('locked_out_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.locator('[data-test="error"]')).toContainText('locked out');
  });
});`},
 {r:"05.12", q:"Write a Playwright script to upload a file and verify that the upload was successful.",
  a:"Uses the public demo at the-internet.herokuapp.com/upload.",
  te:"File select చేసి, upload click చేసి, success page లో file పేరు check.",
  code:`test('upload file', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/upload');
  await page.locator('#file-upload').setInputFiles('test-data/sample.txt');
  await page.locator('#file-submit').click();
  await expect(page.getByRole('heading', { name: 'File Uploaded!' })).toBeVisible();
  await expect(page.locator('#uploaded-files')).toHaveText('sample.txt');
});`},
 {r:"05.13", q:"Write a Playwright script to download a file and validate that it was downloaded successfully.",
  a:"Wait for the download event before the click, then check name and size.",
  te:"Download event wait → click → file పేరు, size check.",
  code:`import fs from 'fs';
test('download file', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/download');
  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('link', { name: 'some-file.txt' }).first().click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toMatch(/\\.txt$/);
  const p = await download.path();
  expect(fs.statSync(p).size).toBeGreaterThan(0);
});`,
  fu:"The demo's file list changes; in an interview, say you'd pick a stable file or your own app's export."},
 {r:"05.14", q:"Write a Playwright script to search for a particular keyword on a web page and validate the displayed results.",
  a:"Search, wait for results, check every result contains the keyword, and check the empty state.",
  te:"Search చేసి, results వచ్చాక ప్రతి result లో keyword ఉందో check.",
  code:`test('search shows matching results', async ({ page }) => {
  await page.goto('/products');
  await page.getByPlaceholder('Search').fill('shirt');
  await page.getByPlaceholder('Search').press('Enter');
  const titles = page.getByTestId('product-title');
  await expect(titles.first()).toBeVisible();
  for (const t of await titles.allTextContents()) {
    expect(t.toLowerCase()).toContain('shirt');
  }
});`},
 {r:"05.15", q:"Write a Playwright script to open YouTube, search for a video, select the first result and play it.",
  a:"Real-site caveats: consent dialogs, ads and layout changes. Handle the consent button if shown, then assert the video is playing by reading the video element's `paused` property.",
  te:"YouTube లో consent popup, ads వస్తాయి — వాటిని handle చేసి, video play అవుతుందో video element తో check.",
  code:`test('play first YouTube result', async ({ page }) => {
  await page.goto('https://www.youtube.com');
  const consent = page.getByRole('button', { name: /Accept all/i });
  if (await consent.isVisible()) await consent.click();
  await page.getByRole('combobox', { name: /Search/i }).fill('Playwright tutorial');
  await page.keyboard.press('Enter');
  await page.locator('ytd-video-renderer a#video-title').first().click();
  const video = page.locator('video');
  await expect(video).toBeVisible();
  await expect.poll(() => video.evaluate((v: HTMLVideoElement) => !v.paused && v.currentTime > 0),
    { timeout: 15000 }).toBe(true);
});`},
 {r:"05.16", q:"Write a Playwright script to open a new tab, navigate to a URL and validate the page title.",
  a:"`context.newPage()` opens a new tab directly.",
  te:"context.newPage() తో కొత్త tab, goto, title check.",
  code:`test('new tab title', async ({ context }) => {
  const tab = await context.newPage();
  await tab.goto('https://playwright.dev');
  await expect(tab).toHaveTitle(/Playwright/);
  await tab.close();
});`},
 {r:"05.17", q:"Write a Playwright script to handle multiple browser tabs and switch between them.",
  a:"Capture the new tab from a click, work in it, then go back to the original.",
  te:"Click తో వచ్చిన tab ని పట్టుకుని, పని చేసి, పాత tab కి తిరిగి రావడం.",
  code:`test('switch tabs', async ({ page, context }) => {
  await page.goto('https://the-internet.herokuapp.com/windows');
  const newTabPromise = context.waitForEvent('page');
  await page.getByRole('link', { name: 'Click Here' }).click();
  const newTab = await newTabPromise;
  await expect(newTab.getByRole('heading')).toHaveText('New Window');
  await page.bringToFront();
  await expect(page.getByRole('heading')).toHaveText('Opening a new window');
  expect(context.pages().length).toBe(2);
});`},
 {r:"05.18", q:"Write a Playwright script to find duplicate characters in a given string.",
  a:"Pure JS inside a test (no browser needed). Same logic as 05.9, written as a test with an assertion.",
  te:"Browser అవసరం లేదు — test లోపల JS logic + assertion.",
  code:`test('duplicate characters', async () => {
  const input = 'automation';
  const seen = new Set<string>(), dup = new Set<string>();
  for (const ch of input) (seen.has(ch) ? dup : seen).add(ch);
  expect([...dup]).toEqual(['a', 't', 'o']);
});`}
 ],
 prac:["Type the login test from memory in under 5 minutes.","Add a third login case: wrong password.","Upload and verify on the-internet demo.","Open 3 tabs and print every title.","Return duplicate characters with their counts."],
 rev:["Arrange-Act-Wait-Assert","Event wait before click","allTextContents for lists","context.newPage for new tab","Explain while typing"]
},

{id:14, t:"API Automation & REST Assured", p:3,
 en:"API tests check the backend directly: status code, headers, body and response time. In Playwright use the `request` fixture (APIRequestContext); REST Assured is the Java equivalent used with Selenium stacks.",
 te:"API testing = UI లేకుండా backend ని నేరుగా test చేయడం — status, headers, body, time. Playwright లో request fixture; Java లో REST Assured.",
 flow:["Build request · method, URL, headers, body","Send (request.get / post)","Receive response","Assert status + headers","Parse JSON → assert fields / schema","Chain id into next call"],
 flowTe:"Request పంపి → response తీసుకుని → status, headers, body check చేసి → అవసరమైతే id ని next API కి పంపడం.",
 table:{h:["Method","Purpose","Typical status"],r:[["GET","read","200"],["POST","create","201"],["PUT","replace","200"],["PATCH","partial update","200"],["DELETE","remove","204 / 200"],["Errors","bad request / auth / not found / server","400 · 401 / 403 · 404 · 500"]]},
 qs:[
 {r:"05.19", q:"What is your experience with API automation testing?",
  a:"Honest answer from your profile: \"I test REST APIs manually in Postman — collections, environments, tests on status and body — and I automate key API checks in Playwright with the `request` fixture, mainly to validate order APIs and to create test data faster than through the UI.\" Add numbers: [ ] API tests in the suite.",
  te:"Postman లో manual API testing, Playwright request fixture తో automation, test data setup — మీ నిజమైన experience చెప్పండి."},
 {r:"05.20", q:"What activities do you perform as part of API automation testing?",
  a:"Read the API contract (Swagger), design positive/negative/boundary cases, automate CRUD flows, validate status/headers/body/schema/response time, test auth (valid, expired, missing token), chain calls (create → get → update → delete), verify DB state with SQL, run in CI and report.",
  te:"Swagger చదవడం, cases design, CRUD automation, status/body/schema check, auth testing, API chaining, DB verification, CI run."},
 {r:"05.21", q:"How do you validate API responses, status codes, headers and response bodies?",
  a:"Status: `expect(res.status()).toBe(201)` or `toBeOK()` for 2xx. Headers: `res.headers()['content-type']`. Body: `await res.json()` then field assertions, `toMatchObject` for partial shape. Schema: a JSON-schema validator like `ajv`.",
  te:"status(), headers(), json() తీసుకుని ప్రతి దాన్ని expect తో check.",
  code:`test('create booking', async ({ request }) => {
  const res = await request.post('https://restful-booker.herokuapp.com/booking', {
    data: { firstname: 'Ravi', lastname: 'Kumar', totalprice: 500, depositpaid: true,
            bookingdates: { checkin: '2026-12-10', checkout: '2026-12-12' } },
  });
  expect(res.status()).toBe(200);
  expect(res.headers()['content-type']).toContain('application/json');
  const body = await res.json();
  expect(body.bookingid).toBeGreaterThan(0);
  expect(body.booking).toMatchObject({ firstname: 'Ravi', totalprice: 500 });
});`},
 {r:"05.22", q:"What tools and libraries have you used for API automation?",
  a:"Postman (manual + collections, Newman for CLI), Playwright `request` / APIRequestContext (automation), `ajv` (schema validation), `@faker-js/faker` (data), Swagger/OpenAPI (contract), and SQL for DB checks. Know of: REST Assured (Java), SuperTest/Axios (Node), Karate.",
  te:"Postman, Playwright request, ajv, faker, Swagger — వాడినవి. REST Assured, SuperTest — తెలిసినవి."},
 {r:"05.23", q:"Write a sample REST Assured Java script to send an API request and validate the HTTP status code.",
  a:"You haven't used Java in projects, so say so — then show you can read and write the basic pattern (given / when / then):",
  te:"Java project లో వాడలేదని చెప్పి, given-when-then pattern రాయగలనని చూపించండి.",
  code:`import static io.restassured.RestAssured.*;
import static org.hamcrest.Matchers.*;
import org.testng.annotations.Test;

public class BookingTest {
  @Test
  public void getBookingReturns200() {
    given()
      .baseUri("https://restful-booker.herokuapp.com")
      .header("Accept", "application/json")
    .when()
      .get("/booking/1")
    .then()
      .statusCode(200)
      .body("firstname", notNullValue());
  }
}`},
 {r:"06.1", q:"How do you integrate API automation tests with your web automation framework?",
  a:"Same Playwright project: `tests/api/` specs use the `request` fixture; UI tests use API calls for **setup/teardown** (create user/order via API, then verify in UI) and `page.route` to mock unstable services. `baseURL` and auth come from the same config; one report covers both. The `page.request` shares cookies with the browser context.",
  te:"API tests ఒకే framework లో. UI tests కి data API తో create చేసి, UI లో verify చేయడం — fast మరియు stable.",
  code:`test('order created by API shows in UI', async ({ page, request }) => {
  const res = await request.post('/api/orders', { data: { item: 'Backpack', qty: 1 } });
  const { id } = await res.json();
  await page.goto('/orders/' + id);
  await expect(page.getByText('Backpack')).toBeVisible();
});`},
 {r:"06.2", q:"How do you handle authentication, request payloads and response validation in API testing?",
  a:"**Auth:** get a token from the login API once (setup or worker fixture) and send `Authorization: Bearer <token>` via `extraHTTPHeaders` or per request; test missing/expired/invalid tokens → 401/403. **Payloads:** build from typed objects or JSON files, vary for negative cases (missing field, wrong type, too long). **Validation:** status, headers, body fields, schema, and DB state.",
  te:"Login API తో token తీసుకుని ప్రతి request లో header గా పంపడం; payload ని JSON/objects తో; response ని status, body, schema తో check.",
  code:`const login = await request.post('/api/login', { data: { user: 'qa', pass: process.env.PASS } });
const { token } = await login.json();
const res = await request.get('/api/orders', { headers: { Authorization: 'Bearer ' + token } });
expect(res.status()).toBe(200);
const noAuth = await request.get('/api/orders');
expect(noAuth.status()).toBe(401);`}
 ],
 prac:["Automate GET /booking/1 on restful-booker and check fields.","Create → get → update → delete a booking (chaining).","Test a missing-token call returns 401/403.","Validate a response with an ajv JSON schema.","Use API setup inside a UI test."],
 rev:["Methods and status codes","request fixture","status / headers / json","Token in Authorization header","API setup for UI tests","REST Assured given-when-then"]
},

{id:15, t:"Selenium Automation Framework & Cucumber BDD", p:2,
 en:"You haven't used Selenium or Cucumber in a project. Answer honestly — \"my project uses Playwright, but I understand these concepts\" — then show the concepts clearly. Faking project experience fails at the first follow-up.",
 te:"Selenium, Cucumber project లో వాడలేదు. \"Concepts తెలుసు, project లో Playwright వాడాం\" అని నిజాయితీగా చెప్పి, concepts స్పష్టంగా వివరించండి.",
 flow:["Feature file (Gherkin)","Step definitions (Java / TS)","Page objects","WebDriver / Playwright","Browser","Report (Extent / Allure)"],
 flowTe:"Feature file లో English steps → step definitions లో code → page objects → browser.",
 qs:[
 {r:"06.3", q:"Can you explain the architecture and folder structure of the Selenium automation framework you worked on?",
  a:"Honest frame: \"I haven't worked on a Selenium framework; I'll describe the standard Java one.\" `src/main/java`: base (DriverFactory, BaseTest), pages (POM with PageFactory), utils (ConfigReader, ExcelUtils, WaitUtils). `src/test/java`: tests (TestNG classes). `src/test/resources`: config.properties, test data, testng.xml. Plus pom.xml (Maven), reports (Extent/Allure), screenshots.",
  te:"\"నేను Selenium framework మీద పని చేయలేదు, standard structure చెప్తాను\" అని మొదలుపెట్టండి.",
  code:`selenium-framework/
├── pom.xml
├── src/main/java/  base/ pages/ utils/
├── src/test/java/  tests/
├── src/test/resources/  config.properties, testng.xml, data/
└── reports/ screenshots/`},
 {r:"06.4", q:"Have you developed a Selenium automation framework from scratch? Walk me through its implementation.",
  a:"\"No — I built my framework from scratch in Playwright (Ch 11).\" Steps would map 1-to-1: Maven project → dependencies (selenium-java, testng, webdrivermanager or Selenium Manager) → DriverFactory with ThreadLocal for parallel → BaseTest setup/teardown → POM → config reader → explicit-wait utils → listeners for screenshots → reports → testng.xml suites → Jenkins.",
  te:"Selenium లో చేయలేదు; Playwright లో scratch నుంచి చేశాను — steps దాదాపు ఒకటే అని map చేసి చెప్పండి."},
 {r:"06.5", q:"What are the key components of your Selenium automation framework?",
  a:"WebDriver management (DriverFactory, ThreadLocal), base test (setup/teardown), page objects, utilities (waits, config, Excel/JSON data), test runner (TestNG/JUnit), listeners (screenshot on failure, retry analyzer), logging (Log4j), reporting (Extent/Allure), build tool (Maven), CI (Jenkins).",
  te:"Driver management, base test, pages, utils, TestNG, listeners, logs, reports, Maven, Jenkins."},
 {r:"06.6", q:"Can you explain the architecture and folder structure of your Cucumber BDD framework?",
  a:"`features/` (.feature files in Gherkin), `stepdefinitions/` (glue code), `pages/`, `hooks/` (@Before/@After), `runners/` (TestRunner with @CucumberOptions: features, glue, tags, plugins), `utils/`, config and reports. In JS/TS: `@cucumber/cucumber` with Playwright, or `playwright-bdd`.",
  te:"features, step definitions, pages, hooks, runner, utils — ఇది Cucumber structure."},
 {r:"06.7", q:"What is the purpose of feature files in Cucumber?",
  a:"They describe behaviour in plain language so business, QA and developers share one specification. Each file holds a Feature with Scenarios; they double as living documentation and acceptance tests.",
  te:"Feature file = business, dev, QA అందరికీ అర్థమయ్యే English లో behaviour. Documentation + tests రెండూ."},
 {r:"06.8", q:"Which language and format are used to write scenarios in a Cucumber feature file?",
  a:"**Gherkin**, a plain-text format with keywords: Feature, Background, Scenario, Scenario Outline + Examples, Given/When/Then/And/But, tags (@smoke), data tables and doc strings. It supports many spoken languages.",
  te:"Gherkin language — Feature, Scenario, Given/When/Then, Examples, tags.",
  code:`@smoke
Feature: Login
  Scenario Outline: Login with different users
    Given I am on the login page
    When I log in as "<user>" with "<password>"
    Then I should see "<result>"
    Examples:
      | user            | password     | result   |
      | standard_user   | secret_sauce | Products |
      | locked_out_user | secret_sauce | locked   |`},
 {r:"06.9", q:"What are Given, When and Then in Cucumber BDD?",
  a:"**Given** = precondition/context (I am on the login page). **When** = the action (I log in). **Then** = the expected outcome (I see Products). **And/But** continue the previous type.",
  te:"Given = ముందు ఉన్న పరిస్థితి. When = చేసే action. Then = రావాల్సిన result."},
 {r:"06.10", q:"How do you connect feature files with step definition files?",
  a:"Through matching text: each Gherkin step is matched to a step definition by a Cucumber Expression or regex, e.g. `@When(\"I log in as {string} with {string}\")`. The runner's `glue` option tells Cucumber where step definitions live. Unmatched steps are reported as undefined with a snippet.",
  te:"Feature step text, step definition annotation text ఒకటే అయితే connect అవుతాయి. glue option తో step definitions folder చెప్తాం.",
  code:`@When("I log in as {string} with {string}")
public void login(String user, String pass) {
  loginPage.login(user, pass);
}`},
 {r:"06.11", q:"How do you integrate Cucumber with Selenium and TestNG or JUnit?",
  a:"Add `cucumber-java` + `cucumber-testng` (or `cucumber-junit-platform-engine`). Create a runner extending `AbstractTestNGCucumberTests` with `@CucumberOptions(features, glue, tags, plugin)`. Hooks start/quit WebDriver; step definitions call page objects. Run via `mvn test` / testng.xml; parallel by overriding the scenarios DataProvider with `parallel = true`.",
  te:"Runner class లో @CucumberOptions, hooks లో driver start/quit, steps నుంచి page objects call.",
  code:`@CucumberOptions(features = "src/test/resources/features",
                 glue = "stepdefinitions",
                 tags = "@smoke",
                 plugin = {"pretty", "html:target/cucumber.html"})
public class TestRunner extends AbstractTestNGCucumberTests { }`}
 ],
 prac:["Write a Gherkin feature for add-to-cart with a Scenario Outline.","Map each step to a Playwright step definition (playwright-bdd or cucumber-js).","Say your honest Selenium answer aloud in 30 seconds.","Draw the Cucumber flow from memory.","List 5 Selenium framework components."],
 rev:["Be honest: concepts, not project","Gherkin keywords","Given / When / Then","glue + matching text","Runner with @CucumberOptions","Selenium ≈ Playwright framework parts"]
},

{id:16, t:"Git & Version Control", p:2,
 en:"Git tracks every change to the framework; GitHub/Bitbucket hosts it and runs reviews through pull requests. Daily work: branch, commit small, pull often, raise a PR, resolve conflicts.",
 te:"Git = code లో ప్రతి మార్పుని record చేసే tool. Branch → commit → push → PR → review → merge — ఇది రోజూ workflow.",
 flow:["git checkout main && git pull","git checkout -b feature/cart-tests","Edit · git add · git commit","git push -u origin feature/cart-tests","Raise PR → review → CI green","Merge → delete branch"],
 flowTe:"Main నుంచి branch తీసి, పని చేసి, push చేసి, PR raise చేసి, review తర్వాత merge.",
 qs:[
 {r:"06.12", q:"Which Git commands do you use regularly as an automation engineer?",
  a:"`git clone`, `status`, `pull`, `checkout -b` / `switch -c`, `add`, `commit -m`, `push`, `log --oneline`, `diff`, `stash` / `stash pop`, `merge`, `rebase`, `fetch`, `branch -d`, `restore`, `reset --soft HEAD~1` (undo last commit, keep changes), `cherry-pick`.",
  te:"clone, pull, checkout -b, add, commit, push, status, log, diff, stash, merge, rebase — రోజూ వాడేవి."},
 {r:"06.13", q:"How do you manage source code in a Git repository and collaborate with team members?",
  a:"Protected `main`; feature branches per task (named with the JIRA id); small focused commits with clear messages; pull/rebase often; PRs with at least one reviewer and CI must pass; resolve review comments; `.gitignore` for reports, `node_modules`, auth files and `.env`; never commit secrets.",
  te:"ప్రతి task కి branch, చిన్న commits, PR review, CI pass అయ్యాకే merge, secrets commit చేయకూడదు."},
 {r:"06.14", q:"What is the difference between Git merge and Git rebase?",
  a:"**Merge** joins two branches with a merge commit — preserves exact history, non-destructive. **Rebase** replays your commits on top of another branch — linear, cleaner history but rewrites commit IDs. Rule: rebase your own local feature branch onto main; never rebase a shared branch others have pulled.",
  te:"Merge = రెండు branches ని ఒక merge commit తో కలపడం. Rebase = మీ commits ని main పైకి తిరిగి పెట్టడం — history నేరుగా ఉంటుంది. Shared branch ని rebase చేయకూడదు.",
  code:`git checkout feature/cart && git merge main      # merge commit
git checkout feature/cart && git rebase main     # replay commits on main`},
 {r:"06.15", q:"What is Git stash, and how do you use it in your daily development workflow?",
  a:"Stash saves uncommitted changes and cleans the working tree so you can switch branches (e.g. urgent fix) and come back. `git stash push -m \"wip cart\"`, `git stash list`, `git stash pop` (apply + drop), `git stash apply stash@{1}`, `git stash -u` to include untracked files.",
  te:"Stash = commit చేయని పని ని పక్కన దాచి, వేరే branch కి వెళ్ళి, తర్వాత తిరిగి తెచ్చుకోవడం."},
 {r:"06.16", q:"How do you resolve merge conflicts when working with pull requests?",
  a:"Update your branch: `git pull origin main` (or rebase). Git marks conflicts with `<<<<<<<`, `=======`, `>>>>>>>`. Open each file, decide the correct combined code (talk to the other author if unsure), remove markers, run the tests, `git add` + `git commit` (or `git rebase --continue`), push. VS Code's merge editor helps.",
  te:"Main ని pull చేసి, conflict markers ఉన్న files లో సరైన code ఉంచి, markers తీసేసి, tests run చేసి, commit + push."},
 {r:"06.17", q:"What steps do you follow to create a feature branch, commit changes and raise a pull request?",
  a:"Follow the flow above. Commit message example: `PROJ-123: add checkout tests for coupon flow`. In the PR: title, what/why, how tested, screenshots or report link, linked JIRA ticket; request reviewers; fix comments; merge when approved and CI is green.",
  te:"Branch → commit (JIRA id తో) → push → PR (ఏమి, ఎందుకు, ఎలా test చేశారు) → review → merge.",
  code:`git checkout main && git pull
git checkout -b feature/PROJ-123-coupon-tests
git add tests/coupon.spec.ts pages/CouponPage.ts
git commit -m "PROJ-123: add coupon checkout tests"
git push -u origin feature/PROJ-123-coupon-tests
# open PR on GitHub → reviewers → CI → merge`}
 ],
 prac:["Create a branch, commit twice, push, open a PR on your Sauce Demo repo.","Make a conflict on purpose between two branches and resolve it.","Stash work, switch branches, pop it back.","Rebase a feature branch on main.","Undo your last commit but keep the changes."],
 rev:["Daily commands","Branch per task","merge vs rebase","stash / pop","Conflict markers","PR checklist"]
},

{id:17, t:"CI/CD & Jenkins Integration", p:3,
 en:"CI runs your Playwright suite automatically on every change or on a schedule, in a clean environment, and publishes reports. Jenkins and GitHub Actions are the common tools.",
 te:"CI/CD = code push అయిన ప్రతిసారీ tests automatic గా run అయి report ఇవ్వడం. Jenkins, GitHub Actions ఎక్కువగా వాడతారు.",
 flow:["Push / PR / nightly timer","Jenkins checks out code","npm ci + npx playwright install --with-deps","npx playwright test (env, workers, shard)","Publish HTML / Allure / JUnit","Notify team (Slack / email)"],
 flowTe:"Trigger → checkout → install → tests → report → notification.",
 qs:[
 {r:"06.18", q:"How do you integrate your Playwright automation framework with Jenkins?",
  a:"Install NodeJS, HTML Publisher, JUnit and Allure plugins (or use the official Playwright Docker image as agent). Create a Pipeline job pointing at the repo's `Jenkinsfile`. Stages: checkout → install → test → publish reports. Triggers: SCM webhook on push/PR, and `cron` for nightly regression.",
  te:"Jenkins లో plugins install చేసి, repo లోని Jenkinsfile తో pipeline job create చేసి, webhook/cron trigger పెట్టడం.",
  code:`pipeline {
  agent { docker { image 'mcr.microsoft.com/playwright:v1.49.0-noble' } }
  parameters { choice(name: 'ENV', choices: ['qa', 'stg'], description: 'Environment') }
  triggers { cron('H 1 * * *') }
  stages {
    stage('Install') { steps { sh 'npm ci' } }
    stage('Test') {
      steps {
        withCredentials([string(credentialsId: 'app-pass', variable: 'PASS')]) {
          sh 'ENV=$ENV npx playwright test --reporter=html,junit,allure-playwright'
        }
      }
    }
  }
  post {
    always {
      junit 'test-results/junit.xml'
      publishHTML(target: [reportDir: 'playwright-report', reportFiles: 'index.html', reportName: 'Playwright Report'])
      allure results: [[path: 'allure-results']]
    }
  }
}`,
  fu:"Match the Docker image tag to your @playwright/test version. The junit reporter needs outputFile set in config."},
 {r:"06.19", q:"How do you configure and execute Playwright test cases through a CI/CD pipeline?",
  a:"In CI: `npm ci` (exact lockfile), `npx playwright install --with-deps` (unless using the Docker image), then `npx playwright test` with CI settings from config (`process.env.CI` → retries 2, fixed workers, `forbidOnly`). Choose scope with `--grep @smoke` on PRs and full suite nightly; split with `--shard=i/n` across agents and merge with `npx playwright merge-reports`.",
  te:"npm ci → browsers install → tests run; PR కి smoke, nightly కి full suite; shard తో machines మధ్య విడదీయడం."},
 {r:"06.20", q:"How do you manage environment variables, credentials and configuration settings in Jenkins?",
  a:"Credentials in the Jenkins Credentials store, injected with `withCredentials` (masked in logs); non-secret config as job parameters (ENV, BROWSER) or `environment {}` in the Jenkinsfile; the framework reads `process.env`. Never hard-code secrets or commit `.env` files.",
  te:"Passwords Jenkins Credentials లో; ENV, BROWSER parameters గా; framework process.env నుంచి చదువుతుంది."},
 {r:"06.21", q:"How do you publish and analyse automation execution reports in Jenkins?",
  a:"Publish the HTML report (HTML Publisher), JUnit XML for the test trend graph, and Allure for history, flaky detection and categories; archive `test-results/` (traces, screenshots, videos) as artifacts. Analyse: failures by type, new vs known, flaky trend, duration trend; share a summary with JIRA links.",
  te:"HTML, JUnit, Allure reports publish చేసి; traces ని artifacts గా ఉంచి; failures ని type ప్రకారం విశ్లేషించడం."},
 {r:"06.22", q:"How do you troubleshoot test failures that occur only during CI/CD execution?",
  a:"Download the trace/screenshots/video artifacts; compare env (headless, viewport, timezone, locale, browser version, base URL, data, secrets present?); check CPU/memory with parallel workers; check network/proxy/firewall to the app; reproduce locally in the same Docker image with `CI=1`; add logging around the failing step. Same as 04.7.",
  te:"CI artifacts (trace) చూసి, environment తేడాలు compare చేసి, అదే Docker image లో local గా reproduce చేయడం."},
 {r:"07.1", q:"How do you manage code changes and prepare your automation framework for continuous integration?",
  a:"Keep it CI-ready: committed lockfile, `npm ci`, config driven by env vars, `forbidOnly` and retries under CI, headless by default, no machine-specific paths, independent parallel-safe tests, lint + type-check (`tsc --noEmit`) stage, reporters that CI understands (junit/html/allure), tags for suite selection, PR checks that must pass before merge.",
  te:"Lockfile, env variables, headless, independent tests, lint/type-check, CI reports, PR checks — framework CI కి ready గా ఉండాలి."}
 ],
 prac:["Write a Jenkinsfile with an ENV parameter.","Add a GitHub Actions workflow that runs @smoke on every PR.","Publish the HTML report as an artifact.","Store the password as a credential and read it in tests.","Shard the suite across 2 jobs and merge reports."],
 rev:["Trigger → install → test → report","Docker image tag = Playwright version","withCredentials","CI settings via process.env.CI","Smoke on PR, full nightly","Artifacts for CI-only failures"]
},

{id:18, t:"Quality Assurance & Agile Methodology", p:2,
 en:"A 3-year QA is expected to shape quality, not only execute tests: contribute in sprint ceremonies, plan regression by risk, choose what to automate, and measure whether automation helps.",
 te:"3 years QA అంటే tests run చేయడమే కాదు — sprint planning లో పాల్గొనడం, risk ప్రకారం regression plan, ఏది automate చేయాలో నిర్ణయించడం.",
 flow:["Backlog refinement · clarify acceptance criteria","Sprint planning · estimate test effort","Development · write cases, automate","Testing · functional + regression","Review / demo","Retro · improve process"],
 flowTe:"Sprint లో ప్రతి stage లో QA పాత్ర ఉంది.",
 qs:[
 {r:"07.2", q:"What is the role of a QA engineer during sprint planning?",
  a:"Clarify acceptance criteria and edge cases for each story, flag testability and dependency risks, estimate testing + automation effort (it's part of the story's points), plan test data and environments, identify regression impact, and agree the Definition of Done includes tests.",
  te:"Acceptance criteria స్పష్టం చేయడం, risks చెప్పడం, testing effort estimate, test data plan, regression impact."},
 {r:"07.3", q:"How do you plan and execute regression testing in your project?",
  a:"Maintain a regression suite tagged by priority. For each release: analyse what changed (impact analysis with devs), pick automated full/partial regression plus manual checks for changed areas, run automated regression nightly and before release on stg, triage failures, raise bugs, report pass rate and risks. Keep the suite updated as features change.",
  te:"మారిన areas కనుక్కుని, automated regression nightly + release ముందు, manual checks మారిన areas కి, failures triage, report."},
 {r:"07.4", q:"How do you identify test cases suitable for automation?",
  a:"Automate: repetitive regression, smoke, data-driven, high-risk business flows (checkout, payment, billing), stable features, cross-browser checks, API checks. Don't automate: one-time tests, exploratory/usability, very unstable UI, CAPTCHA, things cheaper to check by eye.",
  te:"మళ్ళీ మళ్ళీ చేసేవి, ముఖ్యమైన business flows, stable features — automate. ఒక్కసారి చేసేవి, exploratory, మారుతున్న UI — manual."},
 {r:"07.5", q:"How do you decide which automation tool is best suited for a project?",
  a:"Start from the application and team: app type (web, mobile, desktop, API), browsers needed, team language skills, CI stack, budget (open-source vs paid), community and support, reporting needs, and a small proof-of-concept on the real app's hardest flows before deciding.",
  te:"App type, browsers, team కి వచ్చిన language, CI, budget చూసి, చిన్న POC చేసి నిర్ణయించాలి."},
 {r:"07.6", q:"What factors do you consider when selecting an automation testing tool?",
  a:"Supported platforms/browsers; language support; ease of learning; stability (auto-wait, flakiness); speed and parallelism; CI/CD integration; reporting and debugging; community, docs and release activity; cost and licensing; integration with test management/JIRA; maintenance effort.",
  te:"Platforms, language, learning, stability, speed, CI, reports, community, cost, maintenance."},
 {r:"07.7", q:"How do you measure the effectiveness and coverage of your automation suite?",
  a:"Coverage: % of regression cases automated, requirements/stories covered (traceability), critical flows covered. Effectiveness: bugs caught by automation before release, escaped defects, pass rate and flaky rate, execution time trend, manual hours saved per release, maintenance time per sprint.",
  te:"ఎన్ని cases automate అయ్యాయి, automation ఎన్ని bugs పట్టుకుంది, flaky rate, run time, ఎంత manual time ఆదా అయింది."}
 ],
 prac:["Write acceptance criteria + 5 test cases for a 'coupon code' story.","Pick 10 of your manual cases and mark automate / keep manual with a reason.","Draft a regression plan for a POS release.","List 5 metrics you'd report to your manager.","Compare Playwright vs Cypress vs Selenium for a new project."],
 rev:["QA in every ceremony","Impact-based regression","Automate repetitive, stable, high-value","Tool choice via POC","Coverage + effectiveness metrics"]
},

{id:19, t:"Emerging Technologies: AI & LLM Concepts", p:2,
 en:"Interviewers now ask basic AI questions, especially for 'AI Testing Engineer' roles. Know RAG, vector databases, MCP and tokens well enough to explain them and say how you'd test an AI feature.",
 te:"ఇప్పుడు interviews లో AI basics అడుగుతున్నారు — RAG, vector database, MCP, tokens. వాటిని సులభంగా వివరించి, AI feature ని ఎలా test చేస్తారో చెప్పగలగాలి.",
 flow:["User question","Embed question → vector","Search vector DB for similar chunks","Add top chunks to the prompt","LLM answers using that context","Return answer + sources"],
 flowTe:"ఇది RAG flow — ప్రశ్నకు సంబంధించిన documents వెతికి, LLM కి ఇచ్చి, వాటి ఆధారంగా answer.",
 qs:[
 {r:"07.8", q:"What is Retrieval-Augmented Generation (RAG)?",
  a:"RAG makes an LLM answer from your own data: documents are split into chunks and stored as embeddings in a vector database; for each question the most relevant chunks are retrieved and added to the prompt, and the LLM answers using them. Benefits: up-to-date, company-specific answers with sources and fewer hallucinations, without retraining the model. **Testing angle:** check retrieval relevance, answer faithfulness to sources, refusal when no source exists, and citation accuracy.",
  te:"RAG = LLM కి మన documents నుంచి సంబంధిత భాగాలు వెతికి ఇచ్చి, వాటి ఆధారంగా answer చెప్పించడం. Model ని మళ్ళీ train చేయాల్సిన అవసరం లేదు."},
 {r:"07.9", q:"What are vector databases, and how are they used in AI applications?",
  a:"A vector database stores **embeddings** — lists of numbers that capture meaning — and finds the nearest ones to a query vector (cosine similarity, approximate nearest-neighbour indexes). Used for semantic search, RAG, recommendations, de-duplication. Examples: Pinecone, Weaviate, Milvus, Qdrant, pgvector in PostgreSQL.",
  te:"Vector DB = text యొక్క అర్థాన్ని numbers (embeddings) గా దాచి, అర్థం దగ్గరగా ఉన్నవాటిని వెతికే database. Keyword కాదు, meaning తో search."},
 {r:"07.10", q:"What is Model Context Protocol (MCP), and what problem does it solve?",
  a:"MCP is an open protocol, introduced by Anthropic, that standardises how AI applications connect to tools and data sources. An MCP server exposes tools/resources (e.g. a database, JIRA, a browser); any MCP-capable client can use them. It solves the 'N apps × M tools' custom-integration problem — build one server, use it from many AI apps. QA example: the Playwright MCP server lets an AI agent drive a browser through Playwright.",
  te:"MCP = AI apps ని tools, data sources తో connect చేసే ఒకే standard పద్ధతి. ప్రతి tool కి వేరే integration రాయాల్సిన అవసరం లేదు. Playwright MCP తో AI browser ని నడపగలదు."},
 {r:"07.11", q:"What is token optimisation in Large Language Models (LLMs), and why is it important?",
  a:"LLMs read and write **tokens** (pieces of words). Cost, speed and the context-window limit all depend on token count. Optimisation: concise prompts and system instructions, send only relevant context (good retrieval, trimmed chunks), summarise long histories, ask for structured/short outputs, cache repeated prompts, pick a smaller model where enough. Important because it lowers cost and latency and keeps important context inside the window.",
  te:"Token = పదం లోని చిన్న భాగం. ఎక్కువ tokens అంటే ఎక్కువ ఖర్చు, ఎక్కువ సమయం. అవసరమైన context మాత్రమే పంపి, చిన్న prompts, చిన్న outputs తో tokens తగ్గించడమే token optimisation."}
 ],
 prac:["Explain RAG to a friend in 60 seconds, English and Telugu.","List 5 test cases for a RAG chatbot (relevance, hallucination, no-source refusal…).","Try the Playwright MCP server with an AI client and note what it does.","Count tokens of a prompt with a tokenizer tool and shorten it by 30%.","Write 3 ways AI can help your QA work."],
 rev:["RAG = retrieve + generate","Embeddings + similarity search","MCP = standard AI ↔ tool connection","Tokens drive cost, speed, context","How to test AI outputs"]
}
);
