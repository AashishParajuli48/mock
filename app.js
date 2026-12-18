// Small interactions shared by the dashboard pages.
document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('#login-form');
  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const message = document.querySelector('#login-message');
      if (!form.reportValidity()) return;
      message.textContent = 'Signed in! Opening your dashboard…';
      message.classList.add('success');
      window.setTimeout(() => { window.location.href = 'home.html'; }, 650);
    });

    const password = document.querySelector('#password');
    const showButton = document.querySelector('.show-password');
    showButton.addEventListener('click', () => {
      const visible = password.type === 'password';
      password.type = visible ? 'text' : 'password';
      showButton.textContent = visible ? 'Hide' : 'Show';
      showButton.setAttribute('aria-label', visible ? 'Hide password' : 'Show password');
    });

    document.querySelector('#forgot-link').addEventListener('click', (event) => {
      event.preventDefault();
      const message = document.querySelector('#login-message');
      message.textContent = 'For this demo, use any valid email and a password with at least 4 characters.';
      message.classList.remove('success');
    });
  }

  const menuButton = document.querySelector('.mobile-menu');
  const sidebar = document.querySelector('.sidebar');
  if (menuButton && sidebar) {
    menuButton.addEventListener('click', () => sidebar.classList.toggle('open'));
    document.addEventListener('click', (event) => {
      if (!sidebar.contains(event.target) && !menuButton.contains(event.target)) sidebar.classList.remove('open');
    });
  }

  document.querySelectorAll('.search-input').forEach((input) => {
    input.addEventListener('input', () => {
      const table = input.closest('.panel')?.querySelector('tbody');
      if (!table) return;
      const query = input.value.trim().toLowerCase();
      table.querySelectorAll('tr').forEach((row) => {
        row.hidden = !row.textContent.toLowerCase().includes(query);
      });
    });
  });

  const saleButton = document.querySelector('#new-sale');
  if (saleButton) saleButton.addEventListener('click', () => window.alert('Demo mode: new sale entry is ready to connect to your store.'));
  const productButton = document.querySelector('#add-product');
  if (productButton) productButton.addEventListener('click', () => window.alert('Demo mode: product creation is ready to connect to your inventory.'));

  // Keep the small date chip current without changing the dashboard sample dates.
  const date = document.querySelector('.today-date');
  if (date) date.textContent = new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric' }).format(new Date());
});
