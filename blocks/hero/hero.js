/**
 * loads and decorates the hero block
 * @param {Element} block The hero block element
 */
export default function decorate(block) {
  const picture = block.querySelector('picture');
  if (picture) {
    const parent = picture.closest('div');
    if (parent && parent.children.length === 1) {
      parent.classList.add('hero-image');
    }
  }
}
