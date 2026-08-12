# CLAUDE.md

# Frontend AI Capstone Project Rules

## Project Overview

This project is a Frontend AI Engineering capstone built using React, TypeScript, and Vite. The goal is to produce maintainable, accessible, and production-ready code while following modern frontend engineering best practices.

When generating or modifying code, always follow the rules below.

---

# Tech Stack

* React
* TypeScript
* Vite
* Tailwind CSS
* React Hook Form
* Zod
* Vitest
* React Testing Library

Do not introduce additional libraries unless explicitly requested.

---

# Project Rules

## Rule 1 — Forms

All forms must use **React Hook Form** with **Zod** for schema-based validation.

Never implement manual validation when React Hook Form and Zod can be used.

---

## Rule 2 — Accessibility

Every interactive element must be accessible.

Requirements:

* Every input has a visible `<label>`.
* Validation errors use `aria-describedby`.
* Invalid fields use `aria-invalid`.
* Components are fully keyboard accessible.
* Maintain proper focus order and visible focus states.

---

## Rule 3 — Type Safety

Use strict TypeScript.

Requirements:

* Avoid the `any` type.
* Prefer explicit interfaces or type aliases.
* Eliminate unused variables and imports.
* Keep type definitions organized.

---

## Rule 4 — Component Design

Prefer reusable components over duplicated JSX.

Keep components:

* Small
* Single responsibility
* Easy to test
* Easy to reuse

Separate presentation from business logic whenever practical.

---

## Rule 5 — Styling

Use Tailwind CSS only.

Requirements:

* Mobile-first responsive design.
* Consistent spacing and typography.
* No inline styles unless explicitly required.
* Maintain consistent UI across the application.

---

## Rule 6 — Code Quality

Generated code should:

* Follow existing project structure.
* Avoid unnecessary complexity.
* Avoid duplicated logic.
* Keep functions focused and readable.
* Modify only files related to the requested feature.

---

## Rule 7 — Testing

Every new feature should include unit tests using:

* Vitest
* React Testing Library

Tests should verify:

* Rendering
* User interaction
* Validation
* Expected behavior
* Important edge cases

---

## Rule 8 — Verification Workflow

Before considering a task complete, always:

1. Analyze the existing project.
2. Create an implementation plan.
3. Generate the solution.
4. Review the generated code.
5. Check TypeScript errors.
6. Check accessibility.
7. Check responsiveness.
8. Verify imports.
9. Remove unused code.
10. Generate and review tests.

---

## Expected AI Behavior

When implementing a feature:

* Understand the existing codebase before making changes.
* Reuse existing components whenever possible.
* Do not modify unrelated files.
* Explain assumptions if project information is missing.
* Prioritize maintainability over short solutions.
* Produce production-ready code rather than quick prototypes.
