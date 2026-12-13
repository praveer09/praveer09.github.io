---
name: blog-draft
description: Starts and develops a blog post for praveergupta.in. Creates the draft post file from the idea the author gives, proposes an outline, and edits the author's writing against the blog's style guide. Use when the author wants to start writing a post, outline it, or get feedback or edits on a draft.
---

# Blog draft

Read before doing anything:
[`docs/writing/style-guide.md`](../../../docs/writing/style-guide.md),
[`docs/writing/audience.md`](../../../docs/writing/audience.md) and
[`docs/writing/frontmatter.md`](../../../docs/writing/frontmatter.md).

**The author writes; you edit.** Never invent experiences, results, numbers, quotes or
opinions for the author. Where content is missing, leave `TODO(author): …`.

## Start a post

1. Get the idea from the author: a sentence, or a brief with a theme, angle, reader
   takeaway and notes. Ask for what's missing. Check the theme is one of the topics
   in [`docs/writing/audience.md`](../../../docs/writing/audience.md).
2. Propose a title, slug and 3 description options; let the author pick.
3. Make a branch `post/<slug>` from an up-to-date `master`.
4. Create `src/content/blog/<slug>/index.md` with `draft: true`, today's date, 2–3
   existing tags and the chosen title and description.
5. Below the frontmatter, write an **outline**: an opening hook, 3–6 `##` headings,
   each with a line on what it covers, and a closing. Put `TODO(author):` notes where
   the author's own experience is needed. Mark where a diagram would help with
   `<!-- diagram: … -->`.
6. If it came from an issue, comment on the issue with the branch name.
7. Tell the author to run `pnpm dev` and open `http://localhost:4321/blog/<slug>/`.
   Drafts show only in dev.

## Edit a draft

When the author asks for feedback or edits on a section or the whole post:

1. Read the whole post first, even if asked about one section.
2. Give **feedback first**, briefly, in priority order:
   - Does the opening give the hook and the takeaway?
   - Does the structure flow? Is any section missing, or one to cut?
   - Is it clear to a non-specialist (`audience.md`)?
   - Which claims need evidence (`TODO(source):`)?
   - Where would a diagram help?
3. Then **edit in place** only if asked, keeping the author's voice: tighten wording,
   split long paragraphs, fix spelling (British) and grammar, improve headings. Don't
   add new arguments or anecdotes.
4. Summarise what changed in a few bullets so the author can review the diff.

Commit on the post branch when the author asks, with a message like
`Draft: <title>`. Don't open a PR; that is `blog-publish`.
