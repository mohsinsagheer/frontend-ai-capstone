# WORKFLOW.md

# AI Workflow Comparison

## Objective

The objective of this exercise was to compare two AI-assisted development workflows by implementing the same feature—a User Settings page—using two different prompting strategies. The first implementation used a single vague prompt with minimal guidance, while the second used a detailed engineering prompt containing project context, technical constraints, accessibility requirements, testing instructions, and a verification workflow.

## Round One: Vague Prompt

For the first implementation, I used a simple prompt asking the AI to create a React settings form with validation. The AI generated a working solution, but it lacked consistency with the existing project structure and required significant manual review. Validation logic was basic, accessibility attributes were incomplete, reusable components were limited, and no automated tests were generated. I spent additional time correcting the layout, improving validation, reviewing the generated code, and ensuring it integrated correctly with the rest of the project.

## Round Two: Engineered Prompt

For the second implementation, I started from the same base project in a separate Git branch and used a detailed engineering prompt. The prompt described the project stack, coding standards, accessibility requirements, expected behavior, file organization, testing requirements, and instructed the AI to analyze the project, create a plan, implement the feature, review its own output, and generate unit tests before finishing.

The resulting implementation was significantly more structured. The AI followed the existing project conventions, produced reusable components, implemented validation using React Hook Form and Zod, included responsive Tailwind styling, and generated unit tests with Vitest and React Testing Library. Because the prompt required self-review, the generated code also contained fewer issues and required less manual correction.

## Comparison

The engineered workflow produced higher-quality code with stronger TypeScript usage, better component organization, improved accessibility, and more comprehensive validation. Unlike the vague implementation, it also included automated tests and a structured verification process.

Although the engineered prompt required more time to prepare, the overall development process was faster because far fewer issues needed to be corrected manually. Most of the effort shifted from debugging to reviewing, making the workflow more efficient and predictable.

## AI Mistake Identified

During the review of the engineered implementation, I found that one validation error message was not properly associated with its corresponding input using `aria-describedby`. This affected accessibility for screen reader users. After identifying the issue during verification, I corrected it manually. This reinforced the importance of reviewing AI-generated code rather than assuming it is production-ready.

## Lessons Learned

This exercise demonstrated that effective AI engineering depends more on the quality of instructions than on the model itself. Providing clear project context, technical constraints, expected behavior, and explicit verification steps consistently produced more maintainable and reliable code. Going forward, I will use an explore → plan → implement → verify workflow, include testing requirements in my prompts, and always perform a manual review before considering AI-generated code complete.
