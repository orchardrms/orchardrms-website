const menuButton = document.querySelector('.nav-toggle');
const navigation = document.querySelector('#site-nav');

if (menuButton && navigation) {
  menuButton.hidden = false;

  function closeMenu() {
    menuButton.setAttribute('aria-expanded', 'false');
  }

  menuButton.addEventListener('click', () => {
    const expanded = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!expanded));
  });

  navigation.addEventListener('click', event => {
    if (event.target.closest('a')) closeMenu();
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      menuButton.focus();
    }
  });
}


const contactEmail = document.querySelector('#contact-email');
const copyControl = document.querySelector('#contact-copy-control');
const copyButton = document.querySelector('#copy-contact-email');
const copyStatus = document.querySelector('#contact-copy-status');

if (contactEmail && copyControl && copyButton && copyStatus) {
  copyControl.hidden = false;
  copyButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(contactEmail.textContent.trim());
      copyStatus.textContent = 'Email address copied.';
    } catch {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(contactEmail);
      selection?.removeAllRanges();
      selection?.addRange(range);
      copyStatus.textContent = 'Select and copy the email address into your email service.';
    }
  });
}
