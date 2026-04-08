export default function decorate(block) {
  const rows = [...block.children];
  if (rows.length === 0) return;

  // Extract content from rows
  let bgImage = '';
  let pretitle = '';
  let detail = '';
  let headline = '';
  let ctaText = '';
  let ctaUrl = '#';

  rows.forEach((row) => {
    const pic = row.querySelector('picture');
    if (pic) {
      const img = pic.querySelector('img');
      if (img) bgImage = img.src;
      return;
    }

    const cells = [...row.children];
    if (cells.length >= 2) {
      const key = cells[0].textContent.trim().toLowerCase();
      const value = cells[1];
      if (key === 'pretitle') pretitle = value.textContent.trim();
      else if (key === 'detail') detail = value.textContent.trim();
      else if (key === 'headline') headline = value.textContent.trim();
      else if (key === 'cta') {
        const link = value.querySelector('a');
        if (link) {
          ctaText = link.textContent.trim();
          ctaUrl = link.href;
        } else {
          ctaText = value.textContent.trim();
        }
      }
    } else if (cells.length === 1) {
      // Single cell - check for image or text content
      const pic2 = cells[0].querySelector('picture');
      if (pic2) {
        const img = pic2.querySelector('img');
        if (img) bgImage = img.src;
      }
    }
  });

  block.textContent = '';

  if (bgImage) {
    block.style.backgroundImage = `url('${bgImage}')`;
  }

  const content = document.createElement('div');
  content.className = 'offer-content';

  if (pretitle) {
    const pre = document.createElement('p');
    pre.className = 'offer-pretitle';
    pre.textContent = pretitle;
    content.append(pre);
  }

  if (detail) {
    const det = document.createElement('p');
    det.className = 'offer-detail';
    det.textContent = detail;
    content.append(det);
  }

  if (headline) {
    const h = document.createElement('h2');
    h.className = 'offer-headline';
    h.textContent = headline;
    content.append(h);
  }

  if (ctaText) {
    const a = document.createElement('a');
    a.className = 'offer-cta';
    a.href = ctaUrl;
    a.textContent = ctaText;
    content.append(a);
  }

  block.append(content);
}
