/**
 * Loads and decorates the quote block.
 * @param {Element} block The quote block element
 */
export default function decorate(block) {
  const rows = [...block.children];
  const quoteContent = rows[0]?.querySelector(':scope > div');
  const author = rows[1]?.querySelector(':scope > div')?.textContent?.trim() || '';
  const role = rows[2]?.querySelector(':scope > div')?.textContent?.trim() || '';

  const figure = document.createElement('figure');
  const blockquote = document.createElement('blockquote');

  if (quoteContent) {
    [...quoteContent.childNodes].forEach((node) => blockquote.append(node.cloneNode(true)));
  }

  figure.append(blockquote);

  if (author || role) {
    const figcaption = document.createElement('figcaption');

    if (author) {
      const cite = document.createElement('cite');
      cite.textContent = author;
      figcaption.append(cite);
    }

    if (role) {
      const authorRole = document.createElement('span');
      authorRole.textContent = role;
      figcaption.append(authorRole);
    }

    figure.append(figcaption);
  }

  block.replaceChildren(figure);
}
