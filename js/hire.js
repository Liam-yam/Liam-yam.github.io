const hireForm = find('#hireForm');
const hireMessage = find('#hireMessage');

function createQuestion(question) {
  let options = '';
  for (const option of question.options) {
    options += `
      <label class="choice">
        <input type="${question.type}" name="${question.name}" value="${option}" />
        <span>${option}</span>
      </label>
    `;
  }
  return `
    <fieldset class="question">
      <legend>${question.title}</legend>
      <div class="choices">${options}</div>
    </fieldset>
  `;
}

function createField(field) {
  const settings = `name="${field.name}" placeholder="${field.example}" autocomplete="${field.autocomplete}" required`;
  const input = field.type === 'textarea'
    ? `<textarea rows="4" ${settings}></textarea>`
    : `<input type="${field.type}" ${settings} />`;
  return `<label class="field">${field.label}${input}</label>`;
}

function getAnswers() {
  const data = new FormData(hireForm);
  return {
    needs: data.getAll('need').join(', '),
    budget: data.get('budget'),
    timeline: data.get('timeline'),
    name: data.get('name').trim(),
    email: data.get('email').trim(),
    message: data.get('message').trim()
  };
}

function writeEmail() {
  const answers = getAnswers();
  const choices = [
    { label: 'Looking for', value: answers.needs },
    { label: 'Budget', value: answers.budget },
    { label: 'Timeline', value: answers.timeline }
  ];

  const lines = ['Hi Liam,', '', "I'd like to talk about a project with you.", ''];
  for (const choice of choices) {
    if (choice.value) {
      lines.push(`${choice.label}: ${choice.value}`);
    }
  }
  lines.push('', answers.message || '[Tell me about your project]', '', 'Thanks,');
  lines.push(answers.name || '[Your name]', answers.email || '[your@email.com]');

  return {
    subject: answers.needs ? `Project inquiry: ${answers.needs}` : 'Project inquiry',
    body: lines.join('\n').replace(/\n{3,}/g, '\n\n')
  };
}

function showDraft() {
  const draft = writeEmail();
  find('#draftSubject').textContent = draft.subject;
  find('#draftBody').textContent = draft.body;
}

function isFormComplete() {
  const emptyFields = [];
  for (const field of hireForm.querySelectorAll('[required]')) {
    const isValid = field.checkValidity() && field.value.trim() !== '';
    field.setAttribute('aria-invalid', !isValid);
    if (!isValid) {
      emptyFields.push(field);
    }
  }

  if (emptyFields.length > 0) {
    hireMessage.textContent = 'Please add your name, a valid email and a short message.';
    emptyFields[0].focus();
    return false;
  }

  hireMessage.textContent = '';
  return true;
}

function openEmailApp() {
  const { subject, body } = writeEmail();
  const text = encodeURIComponent(body.replace(/\n/g, '\r\n'));
  window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${text}`;
}

function openGmail() {
  const { subject, body } = writeEmail();
  const link = new URL('https://mail.google.com/mail/');
  link.search = new URLSearchParams({ view: 'cm', fs: '1', to: email, su: subject, body });
  window.open(link, '_blank', 'noopener');
}

async function copyEmail() {
  const button = find('#copyButton');
  try {
    await navigator.clipboard.writeText(email);
    button.textContent = 'Copied';
  } catch {
    button.textContent = email;
  }
}

function showLocalTime() {
  find('#localTime').textContent = new Date().toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    timeZone: 'Asia/Manila'
  });
}

function setUpHireForm() {
  fillList('#hireQuestions', hireQuestions, createQuestion);
  fillList('#hireFields', hireFields, createField);
  find('#draftTo').textContent = email;
  showDraft();
  showLocalTime();
  setInterval(showLocalTime, 30000);

  hireForm.addEventListener('input', showDraft);

  hireForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (isFormComplete()) {
      openEmailApp();
    }
  });

  find('#gmailButton').addEventListener('click', () => {
    if (isFormComplete()) {
      openGmail();
    }
  });

  find('#copyButton').addEventListener('click', copyEmail);
}
