const cookieBanner = document.querySelector('[data-cookie-banner]');
const cookieStatus = cookieBanner?.querySelector('[data-cookie-status]');
const cookiePreferenceKey = 'mayankxsec-cookie-preference';

if (cookieBanner) {
  try {
    if (window.localStorage.getItem(cookiePreferenceKey)) {
      cookieBanner.hidden = true;
    }
  } catch (error) {
    console.error('Unable to read the saved cookie preference.', error);
    if (cookieStatus) {
      cookieStatus.textContent =
        'Your browser cannot save this choice; it will apply for this visit only.';
    }
  }

  cookieBanner.querySelectorAll('[data-cookie-choice]').forEach(button => {
    button.addEventListener('click', () => {
      try {
        window.localStorage.setItem(
          cookiePreferenceKey,
          button.dataset.cookieChoice
        );
        cookieBanner.hidden = true;
      } catch (error) {
        console.error('Unable to save the cookie preference.', error);
        if (cookieStatus) {
          cookieStatus.textContent =
            'Your browser cannot save this choice; it will apply for this visit only.';
        }
        window.setTimeout(() => {
          cookieBanner.hidden = true;
        }, 3000);
      }
    });
  });

  document.querySelectorAll('[data-cookie-settings]').forEach(link => {
    link.addEventListener('click', event => {
      event.preventDefault();
      cookieBanner.hidden = false;
      cookieBanner.querySelector('[data-cookie-choice]')?.focus();
    });
  });
}
