/**
 * loads and decorates the hello-world block
 * @param {Element} block The hello-world block element
 */
export default function decorate(block) {
  // Read the authored content from the block's rows
  const rows = [...block.children];

  // Extract name from first row (or default to "World")
  const name = rows[0]?.textContent?.trim() || 'World';

  // Clear the original authored markup
  block.textContent = '';

  // Build the decorated DOM
  const wrapper = document.createElement('div');
  wrapper.classList.add('hello-world-content');

  const heading = document.createElement('h2');
  heading.textContent = `Hello, ${name}!`;

  const message = document.createElement('p');
  message.textContent = 'This is your first Edge Delivery Services block. It works!';

  wrapper.append(heading, message);
  block.append(wrapper);
}
