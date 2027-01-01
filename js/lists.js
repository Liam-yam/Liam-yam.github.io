function createLink(item) {
  return `<a href="${item.link}">${item.label}</a>`;
}

function createMenuLink(page) {
  return `
    <a class="menu-link" href="#${page.name}">
      <span class="menu-label">${page.label}</span>
      <span>${page.note}</span>
    </a>
  `;
}

function createScreenshot(project) {
  return `
    <div class="screenshot">
      <div class="stripes"></div>
      <img src="assets/images/${project.image}" alt="${project.title} screenshot" loading="lazy" />
    </div>
  `;
}

function createFeaturedProject(project) {
  return `
    <article class="project-row">
      <div>
        <h2>${project.title}</h2>
        <p>${project.description}</p>
        <p class="tools">${project.tools.join(', ')}</p>
        <a href="${project.link}">${project.linkText}</a>
      </div>
      ${createScreenshot(project)}
    </article>
  `;
}

function createProjectCard(project) {
  return `
    <article>
      ${createScreenshot(project)}
      <h3>${project.title}</h3>
      <p>${project.description}</p>
      <p class="tools">${project.tools.join(', ')}</p>
      <a href="${project.link}">${project.linkText}</a>
    </article>
  `;
}

function createFact(fact) {
  return `<li><strong>${fact.title}</strong>${fact.detail}</li>`;
}

function createCertificateImage(certificate, index) {
  if (!certificate.image) {
    return '<div class="placeholder">Certificate image here</div>';
  }
  return `
    <button class="certificate-button" type="button" data-index="${index}" aria-haspopup="dialog">
      <img src="assets/images/${certificate.image}" alt="${certificate.title} certificate" loading="lazy" />
    </button>
  `;
}

function createCertificate(certificate, index) {
  return `
    <article class="certificate">
      <p class="certificate-date">${certificate.date}</p>
      <div>
        <h3>${certificate.title}</h3>
        <p>${certificate.issuer}</p>
      </div>
      ${createCertificateImage(certificate, index)}
    </article>
  `;
}

function createTimelineImage(step, index) {
  if (!step.image) {
    return '';
  }
  return `
    <button class="timeline-button" type="button" data-index="${index}" aria-haspopup="dialog">
      <img src="assets/images/${step.image}" width="1920" height="1080" alt="${step.imageAlt}" loading="lazy" />
    </button>
  `;
}

function createTimelineStep(step, index) {
  return `
    <li class="timeline-step">
      <p class="timeline-date">${step.date}</p>
      <div>
        <h3>${step.title}</h3>
        <p>${step.text}</p>
      </div>
      ${createTimelineImage(step, index)}
    </li>
  `;
}

function createReference(reference) {
  return `<li><a href="${reference.link}">${reference.title}</a><span>${reference.source}, ${reference.date}</span></li>`;
}

function showLists() {
  const menuPages = pages.filter((page) => page.inMenu);
  const featured = projects.filter((project) => project.featured);
  const others = projects.filter((project) => !project.featured);
  const footerLinks = [{ label: email, link: `mailto:${email}` }, ...socials];

  fillList('#menuLinks', menuPages, createMenuLink);
  fillList('#menuSocials', socials, createLink);
  fillList('#footerLinks', footerLinks, createLink);
  fillList('#featuredProjects', featured, createFeaturedProject);
  fillList('#otherProjects', others, createProjectCard);
  fillList('#talisayFacts', talisayFacts, createEventDetail);
  fillList('#talisayTimeline', talisayTimeline, createTimelineStep);
  fillList('#talisayReferences', talisayReferences, createReference);
  fillList('#leadershipList', leadership, createFact);
  fillList('#skillList', skills, createFact);
  fillList('#certificateList', certificates, createCertificate);

  find('#year').textContent = new Date().getFullYear();
}
