const eventDialog = find('#eventDialog');
let openEventIndex = 0;

function createEventCard(event, index) {
  const cover = event.photos[0];
  const content = `
    <span class="event-photo"><img src="assets/images/${cover.image}" alt="${cover.alt}" loading="lazy" /></span>
    <span>
      <span class="event-name">${event.name}</span>
      <span class="event-info">${event.date}</span>
      <span class="event-info">${event.place}</span>
      <span class="event-learned">${event.summary}</span>
      <span class="event-highlight">${event.highlight}</span>
      <span class="event-more">See the photos and story</span>
    </span>
  `;

  if (event.link) {
    return `<a class="event-card" href="${event.link}">${content}</a>`;
  }
  return `<button class="event-card" type="button" data-index="${index}" aria-haspopup="dialog">${content}</button>`;
}

function createEventThumb(photo, index) {
  return `
    <button class="event-thumb" type="button" data-index="${index}" aria-label="Show photo ${index + 1}: ${photo.alt}">
      <img src="assets/images/${photo.image}" alt="" />
    </button>
  `;
}

function createEventFacts(facts) {
  let html = '';
  for (const fact of facts) {
    html += createFact(fact);
  }
  return `<ul>${html}</ul>`;
}

function createEventDetail(detail) {
  return `<dt>${detail.label}</dt><dd>${detail.value}</dd>`;
}

function showEventPhoto(photo) {
  const { photos } = events[openEventIndex];
  const mainPhoto = find('#eventPhoto');
  mainPhoto.src = `assets/images/${photo.image}`;
  mainPhoto.alt = photo.alt;
  find('#eventCaption').textContent = photo.caption;

  for (const thumb of document.querySelectorAll('.event-thumb')) {
    thumb.setAttribute('aria-pressed', photos[Number(thumb.dataset.index)] === photo);
  }
}

function showEvent(index) {
  openEventIndex = (index + events.length) % events.length;
  const event = events[openEventIndex];
  const details = [
    { label: 'When and where', value: `${event.date}, ${event.place}` },
    { label: 'Hosted by', value: `<a href="${event.organizer.link}">${event.organizer.name}</a>` },
    { label: 'My CTF result', value: event.result },
    { label: 'What I learned', value: createEventFacts(event.learned) },
    { label: 'Speakers I met', value: createEventFacts(event.speakers) }
  ];

  find('#eventName').textContent = event.name;
  find('#eventTheme').textContent = event.theme;
  fillList('#eventDetails', details, createEventDetail);
  fillList('#eventThumbs', event.photos, createEventThumb);
  showEventPhoto(event.photos[0]);
  find('#eventContent').scrollTo(0, 0);
}

function setUpEvents() {
  fillList('#eventList', [...events, ...documentation], createEventCard);
  find('#eventActions').hidden = events.length < 2;

  for (const card of document.querySelectorAll('button.event-card')) {
    card.addEventListener('click', () => {
      eventDialog.showModal();
      showEvent(Number(card.dataset.index));
    });
  }

  find('#eventThumbs').addEventListener('click', (event) => {
    const thumb = event.target.closest('.event-thumb');
    if (thumb) {
      showEventPhoto(events[openEventIndex].photos[Number(thumb.dataset.index)]);
    }
  });

  find('#previousEvent').addEventListener('click', () => showEvent(openEventIndex - 1));
  find('#nextEvent').addEventListener('click', () => showEvent(openEventIndex + 1));
  find('#closeEvent').addEventListener('click', () => eventDialog.close());

  eventDialog.addEventListener('click', (event) => {
    if (event.target === eventDialog) {
      eventDialog.close();
    }
  });

  eventDialog.addEventListener('keydown', (event) => {
    if (events.length < 2) {
      return;
    }
    if (event.key === 'ArrowLeft') {
      showEvent(openEventIndex - 1);
    }
    if (event.key === 'ArrowRight') {
      showEvent(openEventIndex + 1);
    }
  });
}
