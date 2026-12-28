const eventDialog = find('#eventDialog');
let openEventIndex = 0;

function createEventPhoto(event) {
  if (event.photo) {
    return `<span class="event-photo"><img src="assets/images/${event.photo}" alt="${event.name}" /></span>`;
  }
  return `
    <span class="event-photo placeholder">
      <svg viewBox="0 0 40 40" aria-hidden="true">
        <path d="M5 12h7l3-5h10l3 5h7v21H5z" />
        <circle cx="20" cy="22" r="6.5" />
      </svg>
      <span class="placeholder-text">Event photo here</span>
    </span>
  `;
}

function createEventCard(event, index) {
  return `
    <button class="event-card" type="button" data-index="${index}" aria-haspopup="dialog">
      ${createEventPhoto(event)}
      <span>
        <span class="event-name">${event.name}</span>
        <span class="event-info">${event.date}, ${event.organizer}</span>
        <span class="event-learned">${event.learned}</span>
      </span>
    </button>
  `;
}

function createEventDetail(detail) {
  return `<dt>${detail.label}</dt><dd>${detail.value}</dd>`;
}

function showEvent(index) {
  openEventIndex = (index + events.length) % events.length;
  const event = events[openEventIndex];
  const details = [
    { label: 'Type', value: event.type },
    { label: 'Date', value: event.date },
    { label: 'Organizer', value: event.organizer },
    { label: 'Place', value: event.place },
    { label: 'What I learned', value: event.learned }
  ];

  find('#eventPhoto').innerHTML = createEventPhoto(event);
  find('#eventName').textContent = event.name;
  fillList('#eventDetails', details, createEventDetail);
}

function setUpEvents() {
  fillList('#eventList', events, createEventCard);

  for (const card of document.querySelectorAll('.event-card')) {
    card.addEventListener('click', () => {
      showEvent(Number(card.dataset.index));
      eventDialog.showModal();
    });
  }

  find('#previousEvent').addEventListener('click', () => showEvent(openEventIndex - 1));
  find('#nextEvent').addEventListener('click', () => showEvent(openEventIndex + 1));
  find('#closeEvent').addEventListener('click', () => eventDialog.close());

  eventDialog.addEventListener('click', (event) => {
    if (event.target === eventDialog) {
      eventDialog.close();
    }
  });

  eventDialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') {
      showEvent(openEventIndex - 1);
    }
    if (event.key === 'ArrowRight') {
      showEvent(openEventIndex + 1);
    }
  });
}
