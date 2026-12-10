document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('createEventForm');
  const description = document.getElementById('eventDescription');
  const count = document.getElementById('descriptionCount');
  const dateInput = document.getElementById('eventDate');
  const deadlineInput = document.getElementById('registrationDeadline');
  const message = document.getElementById('formMessage');

  // Prevent selecting dates in the past in this frontend demo.
  const today = new Date();
  const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  dateInput.min = localToday;
  deadlineInput.min = localToday;

  description.addEventListener('input', () => {
    count.textContent = description.value.length;
  });

  dateInput.addEventListener('change', () => {
    deadlineInput.max = dateInput.value;
    if (deadlineInput.value && deadlineInput.value > dateInput.value) deadlineInput.value = '';
  });

  form.addEventListener('submit', event => {
    event.preventDefault();
    message.textContent = '';
    form.classList.add('was-validated');

    if (!form.checkValidity()) {
      message.style.color = '#bd5965';
      message.textContent = 'Please complete all required fields before creating the event.';
      return;
    }

    if (deadlineInput.value && dateInput.value && deadlineInput.value > dateInput.value) {
      deadlineInput.setCustomValidity('Registration deadline must be on or before the event date.');
      deadlineInput.reportValidity();
      deadlineInput.setCustomValidity('');
      message.style.color = '#bd5965';
      message.textContent = 'Registration deadline must be on or before the event date.';
      return;
    }

    const eventName = document.getElementById('eventName').value.trim();
    message.style.color = '#27845f';
    message.textContent = `“${eventName}” passed frontend validation. Database saving will be added during backend integration.`;
  });

  form.addEventListener('reset', () => {
    window.setTimeout(() => {
      form.classList.remove('was-validated');
      count.textContent = '0';
      message.textContent = '';
      deadlineInput.max = '';
    }, 0);
  });
});
