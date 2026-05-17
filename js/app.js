// app.js — Registers the Service Worker on page load

window.addEventListener('load', () => {
  // Check if the browser supports Service Workers
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js')
      .then(reg => {
        console.log('Service Worker registered. Scope:', reg.scope);
      })
      .catch(err => {
        console.error('Service Worker registration failed:', err);
      });
  } else {
    console.log('Service Workers are not supported in this browser.');
  }
});
