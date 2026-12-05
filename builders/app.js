'use strict';

// Deliberately a demo: no endpoints, requests, cookies, or browser storage.
const form = document.querySelector('#signup-form');
const fields = document.querySelector('#form-fields');
const submit = document.querySelector('#submit-button');
const status = document.querySelector('#form-status');
const success = document.querySelector('#success-panel');
const reset = document.querySelector('#reset-button');
const rules = [
  ['full-name', 'name-error', input => input.value.trim().length > 0, 'Add a name to try the demo.'],
  ['email', 'email-error', input => input.value.trim().length > 0 && input.validity.valid, 'Use a valid email, like alex@example.com.'],
  ['personal-laptop', 'laptop-error', input => input.checked, 'Please acknowledge the personal-laptop requirement.'],
  ['updates', 'updates-error', input => input.checked, 'Please acknowledge the update preference for this demo.'],
];
let busy = false;
let errorShown = false;
// For reviewing the failure/retry state: ?demo-error=1. No service is contacted.
const simulateError = new URLSearchParams(window.location.search).get('demo-error') === '1';

function clearError(id, errorId) {
  document.getElementById(id).removeAttribute('aria-invalid');
  document.getElementById(errorId).textContent = '';
}

rules.forEach(([id, errorId]) => {
  document.getElementById(id).addEventListener('input', () => clearError(id, errorId));
});

form.addEventListener('submit', async event => {
  event.preventDefault();
  if (busy) return;
  let firstInvalid;
  rules.forEach(([id, errorId, validate, message]) => {
    const input = document.getElementById(id);
    if (!validate(input)) {
      input.setAttribute('aria-invalid', 'true');
      document.getElementById(errorId).textContent = message;
      firstInvalid ||= input;
    } else clearError(id, errorId);
  });
  if (firstInvalid) {
    status.classList.add('is-error');
    status.textContent = 'Check the highlighted fields to continue.';
    firstInvalid.focus();
    return;
  }
  busy = true;
  fields.disabled = true;
  form.setAttribute('aria-busy', 'true');
  status.classList.remove('is-error');
  status.textContent = 'Trying the demo. Nothing is being sent.';
  submit.firstElementChild.textContent = 'One little moment…';
  await new Promise(resolve => setTimeout(resolve, 650));
  busy = false;
  fields.disabled = false;
  form.removeAttribute('aria-busy');
  submit.firstElementChild.textContent = 'Build with us';
  if (simulateError && !errorShown) {
    errorShown = true;
    status.classList.add('is-error');
    status.textContent = 'Demo error: imagine the signup service is unavailable. Nothing was sent. Your entries are still here—try again.';
    submit.firstElementChild.textContent = 'Try again';
    submit.focus();
    return;
  }
  status.textContent = '';
  form.reset(); // Discard the demo values as soon as the flow completes.
  form.hidden = true;
  success.hidden = false;
  success.focus();
});

reset.addEventListener('click', () => {
  form.reset();
  rules.forEach(([id, errorId]) => clearError(id, errorId));
  status.textContent = '';
  status.classList.remove('is-error');
  errorShown = false;
  success.hidden = true;
  form.hidden = false;
  document.getElementById('full-name').focus();
});

// Leave the form disabled if scripting is unavailable; never fall back to GET.
fields.disabled = false;
