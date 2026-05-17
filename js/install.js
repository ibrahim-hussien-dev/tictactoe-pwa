// install.js — Handles the "Add to Home Screen" / install prompt

// We store the deferred install event here so we can trigger it later
let deferredPrompt = null;

// The browser fires 'beforeinstallprompt' when the app is installable.
// We prevent the default mini-infobar and save the event instead.
window.addEventListener('beforeinstallprompt', (e) => {
  console.log('Install prompt available');

  // Stop the browser's automatic mini-infobar
  e.preventDefault();

  // Save it so we can trigger it on button click
  deferredPrompt = e;

  // Show our custom install button now
  const installBtn = document.getElementById('installBtn');
  if (installBtn) {
    installBtn.style.display = 'block';
  }
});

// When the user clicks our install button, show the native install dialog
const installBtn = document.getElementById('installBtn');
if (installBtn) {
  installBtn.addEventListener('click', async () => {
    if (!deferredPrompt) {
      console.log('No install prompt available');
      return;
    }

    // Trigger the native install prompt
    deferredPrompt.prompt();

    // Wait to see what the user chose
    const result = await deferredPrompt.userChoice;
    console.log('User install choice:', result.outcome);

    // Reset — the prompt can only be used once
    deferredPrompt = null;

    // Hide the install button after use
    installBtn.style.display = 'none';
  });
}

// Hide the install button once the app is already installed
window.addEventListener('appinstalled', () => {
  console.log('App was installed successfully');
  const installBtn = document.getElementById('installBtn');
  if (installBtn) {
    installBtn.style.display = 'none';
  }
  deferredPrompt = null;
});
