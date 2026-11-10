const forms = document.querySelectorAll<HTMLFormElement>('[data-business-form]');

const showStatus = (form: HTMLFormElement, message: string, isError = false) => {
  const status = form.querySelector<HTMLElement>('[data-form-status]');
  if (!status) return;
  status.textContent = message;
  status.classList.remove('hidden');
  status.classList.toggle('border-[#963f2b]', isError);
  status.classList.toggle('border-gold', !isError);
};

const clearStatus = (form: HTMLFormElement) => {
  const status = form.querySelector<HTMLElement>('[data-form-status]');
  status?.classList.add('hidden');
};

const errorFor = (form: HTMLFormElement, name: string) =>
  form.querySelector<HTMLElement>(`[data-error-for="${name}"]`);

const setError = (form: HTMLFormElement, field: HTMLElement, message: string) => {
  const name = field.getAttribute('name') ?? '';
  const errorEl = errorFor(form, name);
  field.setAttribute('aria-invalid', 'true');
  if (errorEl) errorEl.textContent = message;
};

const clearError = (form: HTMLFormElement, field: HTMLElement) => {
  const name = field.getAttribute('name') ?? '';
  const errorEl = errorFor(form, name);
  field.removeAttribute('aria-invalid');
  if (errorEl) errorEl.textContent = '';
};

const validateField = (form: HTMLFormElement, field: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement) => {
  const value = field.value.trim();
  const required = field.hasAttribute('required');

  if (field instanceof HTMLInputElement && field.type === 'checkbox') {
    if (required && !field.checked) {
      setError(form, field, 'Please confirm before submitting.');
      return false;
    }
    clearError(form, field);
    return true;
  }

  if (required && !value) {
    setError(form, field, 'This field is required.');
    return false;
  }

  if (value && field instanceof HTMLInputElement && field.type === 'email') {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
      setError(form, field, 'Enter a valid email address.');
      return false;
    }
  }

  if (value && field instanceof HTMLInputElement && field.type === 'tel') {
    if (!/^[+0-9][0-9\s().-]{7,}$/.test(value)) {
      setError(form, field, 'Enter a valid phone number.');
      return false;
    }
  }

  clearError(form, field);
  return true;
};

const getFields = (form: HTMLFormElement) =>
  Array.from(
    form.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>(
      'input:not([type="hidden"]):not([name="_honey"]), select, textarea',
    ),
  );

const buildMailto = (form: HTMLFormElement) => {
  const email = form.dataset.email ?? '';
  const subject = form.dataset.subject ?? 'Website enquiry';
  const lines: string[] = [];

  getFields(form).forEach((field) => {
    if (!field.name || field.name === '_honey') return;
    if (field instanceof HTMLInputElement && field.type === 'checkbox') {
      if (field.checked) {
        const label = field.closest('label')?.textContent?.trim() ?? field.name;
        lines.push(`${label}`);
      }
      return;
    }
    const label = form.querySelector<HTMLLabelElement>(`label[for="${field.id}"]`)?.textContent?.replace('*', '').trim();
    if (field.value.trim()) lines.push(`${label ?? field.name}: ${field.value.trim()}`);
  });

  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
};

forms.forEach((form) => {
  const fields = getFields(form);
  const submitButton = form.querySelector<HTMLButtonElement>('button[type="submit"]');

  fields.forEach((field) => {
    field.addEventListener('input', () => {
      if (field.getAttribute('aria-invalid') === 'true') clearError(form, field);
    });
    field.addEventListener('change', () => {
      if (field.getAttribute('aria-invalid') === 'true') clearError(form, field);
    });
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    clearStatus(form);

    const honey = form.querySelector<HTMLInputElement>('input[name="_honey"]');
    if (honey?.value) return;

    const valid = fields.map((field) => validateField(form, field)).every(Boolean);
    if (!valid) {
      const firstInvalid = fields.find((field) => field.getAttribute('aria-invalid') === 'true');
      firstInvalid?.focus();
      showStatus(form, 'Please check the highlighted fields and try again.', true);
      return;
    }

    const endpoint = form.dataset.endpoint?.trim();
    const originalText = submitButton?.innerHTML;

    if (!endpoint) {
      window.location.href = buildMailto(form);
      showStatus(
        form,
        'Your email app has been opened with your enquiry. If it did not open, please email us directly.',
      );
      return;
    }

    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = 'Sending…';
    }

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });

      if (!response.ok) throw new Error(`Request failed with status ${response.status}`);

      showStatus(form, form.dataset.success ?? 'Thank you. Your enquiry has been received.');
      form.reset();
      fields.forEach((field) => clearError(form, field));
    } catch {
      showStatus(
        form,
        `We could not send the form right now. Please email ${form.dataset.email ?? 'our team'} directly.`,
        true,
      );
    } finally {
      if (submitButton && originalText) {
        submitButton.disabled = false;
        submitButton.innerHTML = originalText;
      }
    }
  });
});
