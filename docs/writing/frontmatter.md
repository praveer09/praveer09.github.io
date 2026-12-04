# Frontmatter

Every post is `src/content/blog/<slug>/index.md` (or `.mdx`). Its frontmatter must
satisfy the schema in [`src/content.config.ts`](../../src/content.config.ts), which is
the source of truth if this page and the schema disagree.

```yaml
---
title: 'Keeping up with the code: an agentic workflow for reviewing pull requests'
description: 'One or two sentences, about 150–160 characters, that make someone want to read.'
pubDate: '2026-09-06'
tags: [ai, code-review]
draft: true
---
```

| Field | Rules |
|---|---|
| `title` | Sentence case, specific, under about 70 characters if possible. Single-quote it; double any `'` inside. |
| `description` | Used for SEO, the social card and RSS. Aim for 150–160 characters. Say what the reader gets, not "In this post I…". |
| `pubDate` | `YYYY-MM-DD`. Set to the day it is published, not the day the draft started. |
| `updatedDate` | Optional. Only for meaningful updates to a published post. |
| `tags` | 2–3 lowercase, hyphenated tags. Reuse existing tags (list them with `grep -h '^tags' src/content/blog/*/index.md \| sort -u`) before inventing new ones. |
| `draft` | `true` while writing. Drafts show in `pnpm dev` and are never built for production. |
| `cover` | Optional `{ src: ./cover.jpg, alt: '…' }`. Without it, a social card is generated from the title. |
| `linkedinUrl` | Optional. The LinkedIn post where it was shared; shows a "Discuss on LinkedIn" link. Added after publishing. |
| `redirectFrom` | Only for old URLs that should redirect here. New posts leave it out. |

**Slug:** the folder name, lowercase and hyphenated, taken from the title with filler
words dropped. It becomes the URL `/blog/<slug>/` and must never change after
publishing.
