---
name: blog-publish
description: Publishes a finished draft post on praveergupta.in. Runs the pre-publish checklist, sets the publish date, opens a pull request for CI to validate, and drafts the LinkedIn post to share it; afterwards records the LinkedIn link in the post. Use when the author says a post is ready to publish or ship, or wants to share a published post.
---

# Blog publish

Read [`docs/writing/frontmatter.md`](../../../docs/writing/frontmatter.md) and
[`docs/writing/style-guide.md`](../../../docs/writing/style-guide.md).

## 1. Checklist

Check the post and report every problem at once. Fix only the mechanical ones yourself
(formatting, trailing spaces, a missing language on a code block); ask about the rest.

- [ ] No `TODO(author)`, `TODO(source)` or `<!-- diagram: … -->` left.
- [ ] `title` is specific and under about 70 characters.
- [ ] `description` is 150–160 characters and says what the reader gets.
- [ ] 2–3 tags, reusing existing ones.
- [ ] The opening gives the hook and the takeaway (see the style guide).
- [ ] Every image has alt text; every Mermaid diagram has `accTitle` and `accDescr`.
- [ ] Links work: relative links to other posts use `/blog/<slug>/`.
- [ ] Code blocks name their language.

## 2. Open the pull request

1. Set `draft: false` and `pubDate` to today (or the date the author gives).
2. Commit on the `post/<slug>` branch: `Add post: <title>`.
3. Push, and open a PR to `master` titled `Add post: <title>`. Say `Closes #<n>` if it
   came from an idea issue.
4. Wait for CI (`gh pr checks <pr> --watch`). If it fails, read the logs, fix, and push.
   Don't build locally unless the logs aren't enough.
5. Give the author the Cloudflare preview link from the PR. **The author merges**;
   never merge it yourself.

## 3. Share on LinkedIn

After the merge, when the post is live at `https://praveergupta.in/blog/<slug>/`:

1. Draft the LinkedIn post for the author to publish. Write it natively for LinkedIn,
   not as a teaser:
   - A first line that works as a hook on its own: it shows before "…see more".
   - 3–6 short paragraphs or a short list with the key insight, in the author's voice.
   - A question at the end to invite discussion.
   - The post link goes **in the first comment**, not in the body; say so.
   - 3 hashtags at most.
2. Remind the author to paste the post URL into
   https://www.linkedin.com/post-inspector/ first, so LinkedIn picks up the social
   card.
3. When the author shares the LinkedIn post's URL, add `linkedinUrl: '<url>'` to the
   post's frontmatter on a new branch and open a small PR: `Link <slug> to LinkedIn discussion`.
