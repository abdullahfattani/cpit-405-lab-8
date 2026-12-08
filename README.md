# CPIT 405 â€” Lab 8

Author: Abdullah Alfattani

Assignment: https://cpit405.gitlab.io/labs/lab-8/

Run npm install, then npm run dev. Production: npm run build. Uses React useState and React Router. Creates real public short links with the is.gd JSONP API, including custom aliases (5–30 alphanumeric/underscore characters). Link history is saved locally. The service may reject taken aliases or rate-limit requests. Submission requires a public CodeSandbox project in addition to this GitHub repository.


## Links

- GitHub: https://github.com/abdullahfattani/cpit-405-lab-8
- Live app: https://abdullahfattani.github.io/cpit-405-lab-8/
- Public CodeSandbox (required submission): https://codesandbox.io/p/sandbox/d887dh
- CodeSandbox uses a compatible React sandbox entry; the application source is the same as src/main.jsx.

## Validation

Production build passed. Browser tested with mocked shortening-service responses: normal/custom URLs, alias validation, taken aliases, stored history and About route. Public CodeSandbox preview was verified without signing in.
