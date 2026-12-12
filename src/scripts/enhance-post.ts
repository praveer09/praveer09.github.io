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

// Languages to leave unlabelled, and labels that read better than the id.
const NO_LABEL = new Set(['plaintext', 'text', 'txt', 'ansi']);
const LANGUAGE_LABELS: Record<string, string> = {
	js: 'JavaScript',
	javascript: 'JavaScript',
	ts: 'TypeScript',
	typescript: 'TypeScript',
	sh: 'Shell',
	bash: 'Shell',
	shell: 'Shell',
	yml: 'YAML',
	yaml: 'YAML',
	json: 'JSON',
	html: 'HTML',
	css: 'CSS',
	sql: 'SQL',
	xml: 'XML',
	kotlin: 'Kotlin',
	java: 'Java',
	python: 'Python',
	ruby: 'Ruby',
	groovy: 'Groovy',
};

/** A header on each code block with its language and a "Copy" button. */
function addCodeHeaders(root: Element) {
	root.querySelectorAll<HTMLPreElement>('pre').forEach((pre) => {
		const code = pre.querySelector('code');
		if (!code || pre.parentElement?.classList.contains('code-block')) return;
		const wrapper = document.createElement('div');
		wrapper.className = 'code-block';
		pre.replaceWith(wrapper);

		const header = document.createElement('div');
		header.className = 'code-header';
		const lang = pre.dataset.language ?? '';
		const label = document.createElement('span');
		label.textContent = NO_LABEL.has(lang)
			? ''
			: (LANGUAGE_LABELS[lang] ?? lang);
		header.append(label);

		if (navigator.clipboard) {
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
			header.append(button);
		}
		wrapper.append(header, pre);
	});
}

export function enhancePost() {
	const prose = document.querySelector('article .prose');
	if (!prose) return;
	addHeadingAnchors(prose);
	addCodeHeaders(prose);
}
