**Author:** Jaqueline Ristow

# BTA Fresh Market – API Testing with Postman & Newman

This project focuses on API testing for the BTA Fresh Market application. It includes test case design, automated API tests using Postman, and continuous test execution with Newman and GitHub Actions.

## Project Structure

| File | Description |
|---|---|
| `README.md` | Project overview and documentation. |
| `test-cases.txt` | Four test cases (TC1–TC4) covering the BTA Fresh Market buying journey. |
| `postman/assignment1-postman-fruit.js` | Automated API tests validating the products endpoint and product data. |
| `.github/` | GitHub Actions workflow for automated test execution using Newman. |

## Tools & Technologies

- Postman
- Newman
- GitHub Actions
- REST API
- API Testing

## Test Execution

The GitHub Actions workflow automatically runs whenever changes are pushed to the repository.

The workflow executes the Postman test script using Newman against the BTA Fresh Market products API (`GET /v1/products`).

A successful run confirms that all automated assertions passed. If a test fails, the GitHub Actions logs provide details to help identify the issue.
