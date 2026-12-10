/* Contact page — client-side validation + success state. */
(() => {
  'use strict';

  const form = document.getElementById('contact-form');
  if (!form) return;

  const nameField = document.getElementById('contact-name');
  const emailField = document.getElementById('contact-email');
  const messageField = document.getElementById('contact-message');
  const note = document.getElementById('contact-note');
  const success = document.getElementById('contact-success');
  const again = document.getElementById('contact-again');

  const setError = (field, message) => {
    if (!field) return;
    const wrapper = field.closest('.field');
    const error = wrapper ? wrapper.querySelector('.field__error') : null;
    if (error) error.textContent = message;
    field.setAttribute('aria-invalid', message ? 'true' : 'false');
  };

  const validate = () => {
    let valid = true;
    const email = emailField ? emailField.value.trim() : '';

    if (!nameField || !nameField.value.trim()) {
      setError(nameField, 'Please add your name.');
      valid = false;
    } else {
      setError(nameField, '');
    }

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      setError(emailField, 'Please add a valid email address.');
      valid = false;
    } else {
      setError(emailField, '');
    }

    if (!messageField || !messageField.value.trim() || messageField.value.trim().length < 8) {
      setError(messageField, 'Tell us a little more (at least 8 characters).');
      valid = false;
    } else {
      setError(messageField, '');
    }

    return valid;
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!validate()) {
      if (note) note.textContent = 'Please check the highlighted fields.';
      return;
    }

    if (note) note.textContent = '';
    form.hidden = true;
    if (success) {
      success.hidden = false;
      const title = success.querySelector('h3');
      if (title) {
        const name = nameField.value.trim().split(' ')[0];
        title.textContent = `Thank you, ${name}.`;
      }
      success.focus({ preventScroll: true });
    }
  });

  [nameField, emailField, messageField].forEach((field) => {
    if (!field) return;
    field.addEventListener('input', () => {
      setError(field, '');
      if (note) note.textContent = '';
    });
  });

  if (again) {
    again.addEventListener('click', () => {
      form.reset();
      form.hidden = false;
      if (success) success.hidden = true;
      if (nameField) nameField.focus();
    });
  }
})();
