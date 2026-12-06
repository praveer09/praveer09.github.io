// Small progressive enhancements for a post page. Without JavaScript the post
// reads exactly the same; these only add conveniences.

/** A "#" link on each section heading, so readers can link to a section. */
function addHeadingAnchors(root: Element) {
	root.querySelectorAll<HTMLHeadingElement>('h2[id], h3[id]').forEach((h) => {
		if (h.closest('.not-prose') || h.querySelector('.heading-anchor')) return;
		const a = document.createElement('a');
		a.className = 'heading-anchor';
		a.href = `#${h.id}`;
		a.setAttribute('aria-label', `Link to section: ${h.textContent ?? ''}`);
		a.textContent = '#';
		h.append(a);
	});
}

/** A "Copy" button on each code block. */
function addCopyButtons(root: Element) {
	if (!navigator.clipboard) return;
	root.querySelectorAll<HTMLPreElement>('pre').forEach((pre) => {
		const code = pre.querySelector('code');
		if (!code || pre.parentElement?.classList.contains('code-block')) return;
		const wrapper = document.createElement('div');
		wrapper.className = 'code-block';
		pre.replaceWith(wrapper);
		wrapper.append(pre);

		const button = document.createElement('button');
		button.type = 'button';
		button.className = 'copy-code';
		button.textContent = 'Copy';
		button.setAttribute('aria-label', 'Copy code to clipboard');
		button.addEventListener('click', async () => {
			try {
				await navigator.clipboard.writeText(code.innerText);
				button.textContent = 'Copied';
			} catch {
				button.textContent = 'Failed';
			}
			setTimeout(() => (button.textContent = 'Copy'), 2000);
		});
		wrapper.append(button);
	});
}

export function enhancePost() {
	const prose = document.querySelector('article .prose');
	if (!prose) return;
	addHeadingAnchors(prose);
	addCopyButtons(prose);
}
