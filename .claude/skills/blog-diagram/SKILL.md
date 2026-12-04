---
name: blog-diagram
description: Adds a diagram to a praveergupta.in blog post, choosing Mermaid (flows, sequences, architecture; the default) or an Excalidraw sketch (hand-drawn concept pictures), and writes it to this blog's rules. Use when a post needs a diagram, a `<!-- diagram: … -->` marker is filled in, or a Mermaid diagram looks wrong.
---

# Blog diagram

## Pick the tool

| Use                   | When                                                                                                                                                      |
| --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Mermaid** (default) | Flows, pipelines, sequences, state, architecture: anything with boxes and arrows. It is text in the post, diffable, rendered to static SVG at build time. |
| **Excalidraw**        | A hand-drawn "big idea" sketch: a mental model, a metaphor, a before/after picture. Use at most one or two per post.                                      |

## Mermaid rules

Every diagram is a ` ```mermaid ` block in the post, and must have:

```mermaid
flowchart LR
  accTitle: Short title of the diagram
  accDescr: One or two sentences describing what the diagram shows, for screen readers.
  A["Markdown<br/>in Git"] --> B["CI build"]
```

- **`accTitle` and `accDescr` always.** They make the diagram accessible.
- **Left to right (`LR`)** for pipelines; top to bottom (`TB`) for hierarchies. Keep it
  to about 8 nodes; split bigger ones into two diagrams.
- Quote labels containing punctuation: `A["Build + verify"]`. Use `<br/>` for line
  breaks and `&amp;` for `&`.
- For an N×2 grid, connect the row **subgraphs** (`r1 --> r2`), not their children.
  See _Gotchas_ in [`docs/README.md`](../../../docs/README.md).
- Don't set colours or themes; the site config handles that.
- Introduce each diagram in the text before it ("Here is the whole thing on one page").

The build renders every diagram and `scripts/verify-diagrams.mjs` fails CI if one
doesn't render. Mermaid syntax errors show up there, not locally. To check before
pushing, paste the block into https://mermaid.live.

## Excalidraw

You can't draw this yourself. Help the author:

1. Describe the sketch: elements, layout and labels, as a short brief.
2. The author draws it at https://excalidraw.com (or with the VS Code Excalidraw
   extension), then exports **SVG** with **"Embed scene"** turned on so it stays
   editable, and with **background** on so it reads in dark mode.
3. Save it as `src/content/blog/<slug>/<name>.excalidraw.svg`.
4. Embed it: `![Alt text describing the idea](./<name>.excalidraw.svg)`.
