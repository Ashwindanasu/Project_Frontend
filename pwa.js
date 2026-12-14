// Registers the service worker and shows an "Install App" button when Chrome allows it.
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch((err) => console.warn('SW failed:', err));
  });
}

let deferredInstall = null;
const installBtn = document.createElement('button');
installBtn.id = 'installAppBtn';
installBtn.type = 'button';
installBtn.textContent = '⬇ Install App';
installBtn.hidden = true;
document.body.appendChild(installBtn);

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredInstall = e;
  installBtn.hidden = false;
});

installBtn.addEventListener('click', async () => {
  if (!deferredInstall) return;
  deferredInstall.prompt();
  await deferredInstall.userChoice;
  deferredInstall = null;
  installBtn.hidden = true;
});

window.addEventListener('appinstalled', () => { installBtn.hidden = true; });
