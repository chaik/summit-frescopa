export default function decorate(block) {
  const rows = [...block.children];
  if (rows.length === 0) return;

  // First row: image | content
  const firstRow = rows[0];
  const cols = [...firstRow.children];

  block.textContent = '';

  // Image column
  const imageDiv = document.createElement('div');
  imageDiv.className = 'banner-image';
  const pic = cols[0]?.querySelector('picture');
  if (pic) {
    imageDiv.append(pic);
  }

  // Content column
  const contentDiv = document.createElement('div');
  contentDiv.className = 'banner-content';
  if (cols[1]) {
    while (cols[1].firstChild) contentDiv.append(cols[1].firstChild);
  }

  // Style the CTA button
  const cta = contentDiv.querySelector('a');
  if (cta) {
    cta.classList.add('banner-cta');
  }

  // Accent decoration
  const accent = document.createElement('div');
  accent.className = 'banner-accent';
  accent.setAttribute('aria-hidden', 'true');

  block.append(imageDiv, contentDiv, accent);
}
