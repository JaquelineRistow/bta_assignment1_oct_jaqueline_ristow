Student name: Jaqueline Ristow
Assignment: Assignment 1 Postman and Test cases

# Assignment 1

Test cases for the buying journey on BTA Fresh Market, a Postman script that tests its products API, and the GitHub hand-in.

## What is in this repository

| File | What it is |
|---|---|
| `README.md` | This file. Change line 1 to your full name. Line 2 stays as it is. |
| `test-cases.txt` | Part 1: your four test cases, TC1 to TC4, one labelled line per field. |
| `postman/assignment1-postman-fruit.js` | Part 2: your Postman test script. |
| `.github/` | Part 3: runs your Postman tests on GitHub each time you push. Do not edit it. |

## How the check works

Every push starts a run in the **Actions** tab. It wraps your script in a request to `GET /v1/products` and runs it with Newman,
Postman's command-line runner. **Green** means all your tests passed. **Red**: open the run and read which test failed.

Name this repository `bta_assignment1_oct_` followed by your name in lower case with underscores, and add `AndreAcademy` as a collaborator.
