// Every content feature the vault can express. The style guide (blog-nickgracilla/styleguide/styleguide.md)
// must show an example of each, and a test fails when one is missing.
//
// When you add a feature to the site (a photo gallery, say), add an entry here and an example to the guide.
// `marker` is text that appears in the example, such as the syntax that produces it.
export interface Feature {
	name: string;
	marker: string;
}

export const contentFeatures: Feature[] = [
	// Typography
	{ name: 'Heading level 3', marker: '### ' },
	{ name: 'Heading level 4', marker: '#### ' },
	{ name: 'Heading level 5', marker: '##### ' },
	{ name: 'Heading level 6', marker: '###### ' },
	{ name: 'Bold', marker: '**' },
	{ name: 'Italic', marker: '*emphasis*' },
	{ name: 'Inline code', marker: '`inline code`' },
	{ name: 'Link', marker: '](https://' },
	{ name: 'Ordered list', marker: '\n1. ' },
	{ name: 'Unordered list', marker: '\n- ' },
	{ name: 'Nested list', marker: '\n  - ' },
	{ name: 'Blockquote with attribution', marker: '<cite>' },
	{ name: 'Horizontal rule', marker: '\n***\n' },
	{ name: 'Table', marker: '| --- |' },
	// Content features
	{ name: 'Callout: note', marker: '[!NOTE]' },
	{ name: 'Callout: tip', marker: '[!TIP]' },
	{ name: 'Callout: important', marker: '[!IMPORTANT]' },
	{ name: 'Callout: warning', marker: '[!WARNING]' },
	{ name: 'Callout: caution', marker: '[!CAUTION]' },
	{ name: 'The short answer', marker: '[!TIP] The short answer' },
	{ name: 'Numbered steps', marker: '%% steps %%' },
	{ name: 'Footnote', marker: '[^' },
	{ name: 'Math', marker: '$$' },
	{ name: 'Diagram', marker: 'mermaid' },
	{ name: 'Color swatches', marker: '```colors' },
	{ name: 'Code: TypeScript', marker: '```ts' },
	{ name: 'Code: YAML', marker: '```yaml' },
	{ name: 'Code: shell', marker: '```bash' },
	{ name: 'Code: HTML', marker: '```html' },
	{ name: 'Image', marker: '![' },
	{ name: 'Link to another note', marker: '](../' },
	// Page properties
	{ name: 'Property: shortTitle', marker: 'shortTitle' },
	{ name: 'Property: favorite', marker: 'favorite' },
	{ name: 'Property: cover', marker: 'cover' },
	{ name: 'Property: coverFocus', marker: 'coverFocus' },
	{ name: 'Property: tags', marker: 'tags' },
	{ name: 'Property: draft', marker: 'draft' },
	{ name: 'Property: unlisted', marker: 'unlisted' },
	{ name: 'Property: excludeSearch', marker: 'excludeSearch' },
	{ name: 'Property: toc', marker: 'toc' },
	{ name: 'Property: ai', marker: 'ai: ' },
	{ name: 'Property: ai_note', marker: 'ai_note' },
	{ name: 'AI label levels', marker: '`ai-drafted`' },
];
