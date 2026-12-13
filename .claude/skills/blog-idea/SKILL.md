---
name: blog-idea
description: Records a blog post idea for praveergupta.in as a GitHub issue labelled `idea`, or reviews the idea backlog and recommends what to write next. Use when the author has a post idea, wants to note a topic, or asks what to write about.
---

# Blog idea

The backlog is the GitHub issues labelled `idea` in this repo. Read
[`docs/writing/audience.md`](../../../docs/writing/audience.md) first for the
audience and the three topics (the site's themes).

## Record an idea

1. Ask only what's missing to fill the template below. The author may give one line;
   suggest an angle and takeaway, and let them confirm or change it.
2. Check for a similar open issue (`gh issue list --label idea --search "<keywords>"`)
   and published post (`grep -ril "<keyword>" src/content/blog`). If one exists,
   offer to add to it instead.
3. Create the label if it is missing:
   `gh label create idea --color FBCA04 --description "Blog post idea" 2>/dev/null || true`.
4. Create the issue with `gh issue create --label idea --title "<working title>" --body-file -`
   and this body:

   ```markdown
   **Topic:** Solving problems | Working well together | Adapting to AI
   **Angle:** what's specific or contrarian about this take, in one sentence
   **Reader takeaway:** what the reader can do or think differently afterwards
   **Why me / why now:** the experience or trigger behind it
   **Notes:** links, examples, rough points (bullets)
   ```

5. Reply with the issue link.

## Recommend what to write next

1. `gh issue list --label idea --state open --json number,title,body,createdAt`.
2. Check recent posts (`grep -h '^pubDate\|^title' src/content/blog/*/index.md`) for
   topic balance.
3. Recommend one idea and one runner-up, each with a reason: a topic that hasn't been
   covered lately, a strong takeaway, timeliness, or the author's notes being far
   along. Offer to start it with `blog-draft`.
