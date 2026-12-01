# CS446 CI/CD demo: GitHub to Elastic Beanstalk (EC2)

A tiny Node.js web server (letter grade from a score). Every push to `main`:

1. **Test**: `npm test` (Node's built-in test runner) and `npm audit`.
2. **Deploy**: only if the tests pass. GitHub Actions logs in to AWS with **OIDC**
   (an IAM role that trusts this repo; no access keys stored anywhere), zips the app,
   registers it as a new Elastic Beanstalk application version, and deploys it to the
   environment's EC2 instance.

Run locally: `npm test`, then `npm start` and open http://localhost:8080

Setup in AWS (once): an Elastic Beanstalk application `cs446-grade-app` with a Node.js
environment `cs446-grade-env`; an IAM OIDC identity provider for
`token.actions.githubusercontent.com`; an IAM role trusted by this repo's `main` branch.
In GitHub: secrets `AWS_ROLE_ARN` and `EB_BUCKET` (the Beanstalk S3 bucket).

CS446 Cloud Computing, CSU San Marcos, Fall 2026.
