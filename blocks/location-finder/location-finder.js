function getAvailability(zipCode) {
  const locations = {
    10001: [
      {
        name: 'Frescopa Midtown',
        address: '350 5th Ave, New York, NY 10001',
        distance: '0.3 mi',
        times: ['3:30 PM'],
      },
      {
        name: 'Frescopa Gramercy',
        address: '200 Park Ave S, New York, NY 10003',
        distance: '1.2 mi',
        times: ['4:00 PM'],
      },
    ],
    90210: [
      {
        name: 'Frescopa Beverly Hills',
        address: '9876 Wilshire Blvd, Beverly Hills, CA 90210',
        distance: '0.5 mi',
        times: ['10:00 AM', '2:00 PM'],
      },
    ],
    default: [
      {
        name: 'Frescopa Downtown',
        address: '123 Main St, Anytown, USA',
        distance: '1.0 mi',
        times: ['11:00 AM', '3:00 PM'],
      },
      {
        name: 'Frescopa Uptown',
        address: '456 Oak Ave, Anytown, USA',
        distance: '2.5 mi',
        times: ['1:00 PM', '4:30 PM'],
      },
    ],
  };

  return locations[zipCode] || locations.default;
}

function buildLocationCard(location) {
  const card = document.createElement('div');
  card.className = 'location-finder-card';

  const header = document.createElement('div');
  header.className = 'location-finder-card-header';

  const name = document.createElement('h4');
  name.className = 'location-finder-card-name';
  name.textContent = location.name;

  const distance = document.createElement('span');
  distance.className = 'location-finder-card-distance';
  distance.textContent = location.distance;

  header.append(name, distance);

  const address = document.createElement('p');
  address.className = 'location-finder-card-address';
  address.textContent = location.address;

  const times = document.createElement('div');
  times.className = 'location-finder-times';

  location.times.forEach((time) => {
    const option = document.createElement('label');
    option.className = 'location-finder-time-option';

    const radio = document.createElement('input');
    radio.type = 'radio';
    radio.name = 'tasting-time';
    radio.value = `${location.name}|${time}`;

    const label = document.createElement('span');
    label.className = 'location-finder-time-label';
    label.textContent = time;

    option.append(radio, label);
    times.append(option);
  });

  card.append(header, address, times);
  return card;
}

function showResults(block, zipCode) {
  const locations = getAvailability(zipCode);
  const overlay = block.querySelector('.location-finder-overlay');
  const results = block.querySelector('.location-finder-results');
  const subtitle = block.querySelector('.location-finder-modal-subtitle');
  const confirmBtn = block.querySelector('.location-finder-confirm-btn');

  results.innerHTML = '';
  subtitle.textContent = `Showing results for zip code ${zipCode}`;
  confirmBtn.disabled = true;

  if (locations.length === 0) {
    results.innerHTML = '<p class="location-finder-no-results">No locations found near this zip code.</p>';
  } else {
    locations.forEach((loc) => {
      results.append(buildLocationCard(loc));
    });
  }

  // Listen for time slot selection
  results.addEventListener('change', (e) => {
    if (e.target.name === 'tasting-time') {
      // Mark selected card
      results.querySelectorAll('.location-finder-card').forEach((c) => c.classList.remove('location-finder-card-selected'));
      e.target.closest('.location-finder-card').classList.add('location-finder-card-selected');
      confirmBtn.disabled = false;
    }
  });

  overlay.hidden = false;
}

function showConfirmation(block) {
  const selected = block.querySelector('input[name="tasting-time"]:checked');
  if (!selected) return;

  const [locationName, timeSlot] = selected.value.split('|');
  const card = selected.closest('.location-finder-card');
  const address = card.querySelector('.location-finder-card-address').textContent;

  const confirmation = block.querySelector('.location-finder-confirmation');
  const details = block.querySelector('.location-finder-confirm-details');

  details.innerHTML = `
    <strong>Location:</strong> ${locationName}<br>
    <strong>Address:</strong> ${address}<br>
    <strong>Time:</strong> ${timeSlot}<br>
    <strong>Experience:</strong> Coffee Bean Tasting
  `;

  block.querySelector('.location-finder-overlay').hidden = true;
  confirmation.hidden = false;
}

export default function decorate(block) {
  const rows = [...block.children];

  // Extract content from authored rows
  let title = 'Schedule a Frescopa coffee bean tasting experience';
  let labelText = 'Find a Location NOW';
  let placeholder = 'Zip code';
  let buttonText = 'Search';

  rows.forEach((row) => {
    const cells = [...row.children];
    if (cells.length >= 2) {
      const key = cells[0].textContent.trim().toLowerCase();
      const value = cells[1].textContent.trim();
      if (key === 'title') title = value;
      else if (key === 'label') labelText = value;
      else if (key === 'placeholder') placeholder = value;
      else if (key === 'button') buttonText = value;
    }
  });

  block.textContent = '';

  // Panel (left side)
  const panel = document.createElement('div');
  panel.className = 'location-finder-panel';

  const titleEl = document.createElement('h2');
  titleEl.className = 'location-finder-title';
  titleEl.textContent = title;

  const label = document.createElement('p');
  label.className = 'location-finder-label';
  label.textContent = labelText;

  const searchGroup = document.createElement('div');
  searchGroup.className = 'location-finder-search';

  const input = document.createElement('input');
  input.type = 'text';
  input.className = 'location-finder-input';
  input.placeholder = placeholder;
  input.setAttribute('aria-label', labelText);
  input.maxLength = 10;

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'location-finder-button';
  btn.textContent = buttonText;

  searchGroup.append(input, btn);
  panel.append(titleEl, label, searchGroup);

  // Map placeholder (right side)
  const mapArea = document.createElement('div');
  mapArea.className = 'location-finder-map';
  mapArea.setAttribute('aria-hidden', 'true');

  const mapPlaceholder = document.createElement('div');
  mapPlaceholder.className = 'location-finder-map-placeholder';
  mapPlaceholder.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="currentColor" stroke-width="1.5">
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z"/>
    </svg>
    <span>Map View</span>
  `;
  mapArea.append(mapPlaceholder);

  // Modal overlay for results
  const overlay = document.createElement('div');
  overlay.className = 'location-finder-overlay';
  overlay.hidden = true;
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', 'Nearby Frescopa Locations');

  const modal = document.createElement('div');
  modal.className = 'location-finder-modal';

  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'location-finder-modal-close';
  closeBtn.setAttribute('aria-label', 'Close');
  closeBtn.innerHTML = '&times;';

  const modalTitle = document.createElement('h3');
  modalTitle.className = 'location-finder-modal-title';
  modalTitle.textContent = 'Nearby Frescopa Locations';

  const modalSubtitle = document.createElement('p');
  modalSubtitle.className = 'location-finder-modal-subtitle';

  const resultsContainer = document.createElement('div');
  resultsContainer.className = 'location-finder-results';

  const modalActions = document.createElement('div');
  modalActions.className = 'location-finder-modal-actions';

  const confirmBtn = document.createElement('button');
  confirmBtn.type = 'button';
  confirmBtn.className = 'location-finder-confirm-btn';
  confirmBtn.textContent = 'Confirm Reservation';
  confirmBtn.disabled = true;

  modalActions.append(confirmBtn);
  modal.append(closeBtn, modalTitle, modalSubtitle, resultsContainer, modalActions);
  overlay.append(modal);

  // Confirmation overlay
  const confirmation = document.createElement('div');
  confirmation.className = 'location-finder-confirmation';
  confirmation.hidden = true;
  confirmation.setAttribute('role', 'dialog');
  confirmation.setAttribute('aria-modal', 'true');
  confirmation.setAttribute('aria-label', 'Reservation Confirmation');

  const confirmCard = document.createElement('div');
  confirmCard.className = 'location-finder-confirm-card';

  const confirmIcon = document.createElement('div');
  confirmIcon.className = 'location-finder-confirm-icon';
  confirmIcon.setAttribute('aria-hidden', 'true');
  confirmIcon.textContent = '✓';

  const confirmTitle = document.createElement('h3');
  confirmTitle.className = 'location-finder-confirm-title';
  confirmTitle.textContent = 'Reservation Confirmed!';

  const confirmDetails = document.createElement('div');
  confirmDetails.className = 'location-finder-confirm-details';

  const doneBtn = document.createElement('button');
  doneBtn.type = 'button';
  doneBtn.className = 'location-finder-done-btn';
  doneBtn.textContent = 'Done';

  confirmCard.append(confirmIcon, confirmTitle, confirmDetails, doneBtn);
  confirmation.append(confirmCard);

  block.append(panel, mapArea, overlay, confirmation);

  // Event listeners
  btn.addEventListener('click', () => {
    const zip = input.value.trim();
    if (zip) showResults(block, zip);
  });

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const zip = input.value.trim();
      if (zip) showResults(block, zip);
    }
  });

  closeBtn.addEventListener('click', () => {
    overlay.hidden = true;
  });

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) overlay.hidden = true;
  });

  confirmBtn.addEventListener('click', () => {
    showConfirmation(block);
  });

  doneBtn.addEventListener('click', () => {
    confirmation.hidden = true;
  });

  confirmation.addEventListener('click', (e) => {
    if (e.target === confirmation) confirmation.hidden = true;
  });
}
