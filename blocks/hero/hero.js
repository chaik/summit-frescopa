export default function decorate(block) {
  const rows = [...block.children];
  if (rows.length === 0) return;

  // Find the image and content
  let pictureEl = null;
  const contentEls = [];

  rows.forEach((row) => {
    const pic = row.querySelector('picture');
    if (pic && !pictureEl) {
      pictureEl = pic;
    } else {
      // Collect all content divs
      [...row.children].forEach((col) => {
        contentEls.push(...col.childNodes);
      });
    }
  });

  block.textContent = '';

  if (pictureEl) {
    block.append(pictureEl);
  }

  const contentDiv = document.createElement('div');
  contentDiv.className = 'hero-content';

  contentEls.forEach((node) => {
    contentDiv.append(node);
  });

  // Identify pretitle (first small text paragraph before heading)
  const firstP = contentDiv.querySelector('p:first-child');
  const firstHeading = contentDiv.querySelector('h1, h2, h3');
  // eslint-disable-next-line no-bitwise
  if (firstP && firstHeading && (firstP.compareDocumentPosition(firstHeading)
    & Node.DOCUMENT_POSITION_FOLLOWING)) {
    const text = firstP.textContent.trim();
    if (text.length < 60 && !firstP.querySelector('a')) {
      firstP.classList.add('hero-pretitle');
    }
  }

  block.append(contentDiv);
}
