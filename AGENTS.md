# AGENTS

Copy `templates/LESSON_TEMPLATE.md` to `lessons/<topic_name>.md`.

Put instructor notes only in the bottom `<details>` block, after `## Additional Resources`.

Run `npm run check-links`.

Before writing any student-facing or public prose (lessons, slides, rubrics, feedback, email, chat, captions, scripts, social posts), read `agents_write_public_content.md`.

Follow [UNIVERSAL_WORKFLOW.md](UNIVERSAL_WORKFLOW.md) for project work. Sections B and C apply globally. Section A stays project-specific. Existing approval gates in that file control conflicts.

This repo is public. Never commit personal data, company names, or secrets. Run `npm install` once so `.githooks/` blocks them at commit time; CI (`pii-gate`) blocks them again. Use `instructor@example.com`-style placeholders. Keep the company/person denylist in the untracked `.pii-denylist` file (one name per line; start a line with `=` to match its exact case only), never in the tree. CI reads the same list from the `PII_DENYLIST` secret. Run `npm run check-pii` to scan every tracked file.
