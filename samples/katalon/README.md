# Katalon Sauce Demo & Restful Booker sample

Practice Katalon Studio project with web UI test cases and REST web-service objects.

This is a sample project, not production work. It targets public demo apps: [Sauce Demo](https://www.saucedemo.com) and [Restful Booker](https://restful-booker.herokuapp.com).

## What it tests

- Sauce Demo login, locked-out error, and add-to-cart
- Restful Booker list, create, read, update, and delete

## Structure

```
saucedemo-booker.prj          Project file (open this in Katalon Studio)
Object Repository/Page_*      Web UI test objects
Object Repository/API/Booker  REST request objects
Test Cases/UI                 UI cases (.tc metadata)
Test Cases/API                API cases
Scripts/                      Groovy for each test case
Test Suites/TS_Smoke.ts       Suite that runs every case
Profiles/default.glbl         Base URLs and timeout
```

## How to run

1. Install Katalon Studio.
2. File → Open Project → select `saucedemo-booker.prj`.
3. Open **Test Suites/TS_Smoke** and run with Chrome.
4. Or from Katalon Runtime Engine:

```bash
katalonc -noSplash -runMode=console -projectPath="$(pwd)/saucedemo-booker.prj" -testSuitePath="Test Suites/TS_Smoke" -browserType="Chrome" -executionProfile="default"
```

Reports are written under `Reports/` after a run.
