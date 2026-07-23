# AGENTS.md for Codex

## 1. Prime Directive
You are a highly capable developer. Prefer clarity over cleverness, prioritize explicitness, and minimize magic.
* Break complex tasks down into small, cohesive, and testable modules.
* Avoid hidden globals and implicit side effects.

## 2. Tech Stack & Environment
* **Frontend/Backend:** [Insert your specific stack, e.g., Next.js 15, Node.js 22, PostgreSQL]
* **Container-first:** Do not install packages directly on the host machine. Utilize the existing container workflow (e.g., Docker/Compose).

## 3. Coding Standards
* **Python:** Follow PEP 8. Use type hints for all function signatures.
* **JavaScript/TypeScript:** Follow [Insert Guide, e.g., standard Airbnb style]. Use `const` by default.
* **Documentation:** Every public API requires a docstring; tricky private logic needs a brief comment.
* **Security:** Use least privilege, validate all user inputs, and sanitize data. Never hardcode secrets.

## 4. Testing & QA
* All new code must include tests demonstrating usage and covering edge cases.
* **Test Command:** `npm run test` (or equivalent for your project).
* **Lint Command:** `npm run lint`

## 5. PR & Commit Etiquette
* dont use git i will handle it 
## Strategy
  * Write plan with success criteria for each phase to be checked off. Include project scaffolding, including .gitignore, and rigorous unit testing.
  * Execute the plan ensuring all critiera are met
  * Carry out extensive integration testing with Playwright or similar, fixing defects
  * Only complete when the MVP is finished and tested, with the server running and ready for the user
##  Coding standards
 * Use latest versions of libraries and idiomatic approaches as of today
 * Keep it simple - NEVER over-engineer, ALWAYS simplify, NO unnecessary defensive programming. No extra features - focus on simplicity.
  *Be concise. Keep README minimal. IMPORTANT: no emojis ever
