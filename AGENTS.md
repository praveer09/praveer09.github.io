# Agent guide for this repo

This is Praveer Gupta's blog, [praveergupta.in](https://praveergupta.in): an Astro
static site with posts in Markdown. How it is built and deployed:
[`docs/README.md`](docs/README.md).

## Writing posts

Writing runs through three skills in `.claude/skills/`, one per stage. Ideas are
kept privately by the author; a post starts from the idea they give `blog-draft`.

| Stage   | Skill          | What it does                                                        |
| ------- | -------------- | ------------------------------------------------------------------- |
| Draft   | `blog-draft`   | Creates the draft post, outlines it, and edits the author's writing |
| Diagram | `blog-diagram` | Adds a Mermaid diagram or an Excalidraw sketch                      |
| Publish | `blog-publish` | Runs the checklist, opens the PR, drafts the LinkedIn post          |

Every skill follows [`docs/writing/`](docs/writing/): the style guide, the audience
and the frontmatter rules.

The author writes; the agent edits. Never invent experiences, opinions, numbers or
quotes and present them as the author's.

## Validation

Do not run local build, lint or typecheck for routine changes. Push a branch, open a
pull request and let GitHub Actions and the Cloudflare Pages preview validate it
(see [`.github/copilot-instructions.md`](.github/copilot-instructions.md)). Never
merge a pull request; the author does that.
