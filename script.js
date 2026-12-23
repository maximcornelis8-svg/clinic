// Show what visitors should bring.
const tipsButton = document.querySelector('#tips-button');
const tips = document.querySelector('#tips');

tipsButton.addEventListener('click', () => {
  tips.textContent =
    'Bring your bicycle, a lock and, if you have them, the parts you want fitted.';
});

// Calculate the estimated price.
const service = document.querySelector('#service');
const repairs = document.querySelector('#repairs');
const total = document.querySelector('#total');

function showEstimate() {
  const count = Math.max(0, Math.floor(Number(repairs.value) || 0));
  const price = Number(service.value) + count * 5;
  total.textContent = 'EUR ' + price;
}

service.addEventListener('change', showEstimate);
service.addEventListener('input', showEstimate);
repairs.addEventListener('input', showEstimate);
repairs.addEventListener('change', showEstimate);
showEstimate();

// Explain that this demonstration does not submit or book anything.
const form = document.querySelector('#booking-form');
const message = document.querySelector('#message');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const notice = 'Nothing was sent or booked: this page cannot take bookings yet.';
  message.textContent = notice;

  const name = document.querySelector('#name').value.trim();
  const email = document.querySelector('#email').value.trim();

  if (name === '') {
    message.textContent = notice + ' Please enter your name.';
    return;
  }
  if (email === '') {
    message.textContent = notice + ' Please enter your email address.';
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    message.textContent = notice + ' Please enter a valid email address.';
    return;
  }
});
