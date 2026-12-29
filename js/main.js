let lastFrame = performance.now();

function animate(now) {
  const seconds = limit((now - lastFrame) / 1000, 0, 0.05);
  lastFrame = now;
  updatePortrait(now, seconds);
  updateWizard(now, seconds);
  updateWorkspace(now, seconds);
  requestAnimationFrame(animate);
}

showLists();
setUpEvents();
setUpPreview();
setUpHireForm();
setUpPortrait();
setUpWizard();
setUpWorkspace();
setUpNavigation();

if (!reduceMotion) {
  followPointer();
  requestAnimationFrame(animate);
}
