let lastFrame = performance.now();

function animate(now) {
  const seconds = limit((now - lastFrame) / 1000, 0, 0.05);
  lastFrame = now;
  updatePortrait(now, seconds);
  updateOwl(now, seconds);
  updateWorkspace(now, seconds);
  requestAnimationFrame(animate);
}

showLists();
setUpEvents();
setUpPreview();
setUpHireForm();
setUpPortrait();
setUpOwl();
setUpWorkspace();
setUpNavigation();

if (!reduceMotion) {
  followPointer();
  requestAnimationFrame(animate);
}
