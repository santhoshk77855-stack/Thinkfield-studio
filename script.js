const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');
menuButton?.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});
navigation?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  navigation.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
}));
const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

// Paste your deployed Google Apps Script Web App URL here to activate Sheets storage.
const GOOGLE_SHEETS_WEB_APP_URL = 'https://script.google.com/macros/s/AKfycbyaU3cJYO62Y4eqBAlqdFbkzyLQob1fhE8n6pGDEpm99IvUxML7JmysFd9a51OtMVFczA/exec';
const STUDIO_WHATSAPP = '918220954275';
const STUDIO_EMAIL = 'santhoshk77855@gmail.com';
const form = document.querySelector('#contactForm');
form?.addEventListener('submit', async event => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const data = Object.fromEntries(new FormData(form).entries());
  const note = document.querySelector('#formNote');
  const submit = form.querySelector('button[type="submit"]');
  if (data.website) return; // spam honeypot
  const payload = {
    name: data.name.trim(), mobile: data.phone.trim(), email: data.email.trim(),
    service: data.service, message: data.message.trim(),
    source: window.location.href, submittedAt: new Date().toISOString()
  };
  const message = `Hello Thinkfield Studio!\n\nName: ${payload.name}\nMobile: ${payload.mobile}\nEmail: ${payload.email || 'Not provided'}\nService: ${payload.service}\nProject: ${payload.message || 'Not provided'}`;
  const waUrl = `https://wa.me/${STUDIO_WHATSAPP}?text=${encodeURIComponent(message)}`;
  if (!GOOGLE_SHEETS_WEB_APP_URL.startsWith('https://script.google.com/macros/s/')) {
    note.textContent = 'Google Sheets is not connected yet. Your enquiry is ready to send through WhatsApp.';
    window.open(waUrl, '_blank', 'noopener');
    return;
  }
  submit.disabled = true;
  submit.textContent = 'Sending…';
  try {
    // Apps Script accepts text/plain JSON. no-cors prevents a browser preflight;
    // the browser cannot read the response, so verify new rows in your Sheet.
    await fetch(GOOGLE_SHEETS_WEB_APP_URL, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(payload) });
    note.textContent = 'Your enquiry has been sent to the Google Sheets endpoint. Please check your Enquiries tab to confirm it was recorded.';
    form.reset();
  } catch (error) {
    note.textContent = 'We could not submit the form. Please contact us on WhatsApp instead.';
    window.open(waUrl, '_blank', 'noopener');
  } finally {
    submit.disabled = false;
    submit.innerHTML = 'Send enquiry <span>↗</span>';
  }
});
