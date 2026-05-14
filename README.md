### Scalapay QA Automation Assignment

## Tech Stack

- Node.js
- Playwright

---

## Installation

```bash
npm install
npx playwright install
```

---

## Environment Variables

Create a `.env` file in the project root and add:

```.env
BASE_URL=https://api.example.com
UI_URL=https://app.example.com
EMAIL=test@example.com
PASSWORD=your_password_here
API_TOKEN=your_api_token
PAYMENT_TOKEN=your_payment_token
```

---

## Run Tests

- Run all tests
```bash
npm test
```

- Run API tests
```bash
npm run test:api
```

- Run UI tests
```bash
npm run test:ui
```

---

## Bonus: Troubleshooting "unknown error" 

Steps to take: 

1. When a web interface returns an “unknown error”, I would start by isolating the error, analyze data, and try to determine the underlying cause.  

    # Isolating the error
- Reproduce the issue in the same environment. Confirm whether it is intermittent or reproducible.
- Check browser DevTools: Network/Console tabs to identify failing requests and status codes/JavaScript errors or unhandled exceptions
- Use Postman (or similar) to verify if the issue is UI-related or API/backend-related
    # Analyze data
- Check application logs and/or monitoring tools  
- Check environment factors: recent deployments, config changes, or environment-specific issues
    # Determine underlying cause
- Identify whether issue is frontend handling, backend exception, or external service failure

2. Once the issue is identified, I would proceed with documenting the findings and their proper management:
    # Documenting findings
- Create/update a bug and include steps to reproduce, root cause and impacted areas
- Provide evidence (logs, API responses, screenshots)
    # Report and communicate
- Share the findings with the team members and align on next steps 
    # Verify fix
- Retest manually once fixed
- Add/extend automation test coverage to prevent regression

---