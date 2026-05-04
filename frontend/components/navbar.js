const user = JSON.parse(localStorage.getItem('user'));
const navbarEl = document.getElementById('navbar');

if (navbarEl) {
  const initials = user ? user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0,2) : '';
  navbarEl.innerHTML = `
    <nav class="navbar">
      <a href="index.html" class="navbar-brand">
        <div class="brand-icon">🏠</div>
        <div class="brand-name">Lux<span>Estate</span></div>
      </a>
      <div class="navbar-links">
        <a href="index.html">Home</a>
        <a href="dashboard.html">Properties</a>
        ${user?.role === 'admin' ? '<a href="admin.html">Admin</a>' : ''}
      </div>
      <div class="navbar-right">
        ${user
          ? `<div class="navbar-user">
               <div class="navbar-avatar">${initials}</div>
               <span>${user.name}</span>
             </div>
             <button class="btn btn-gold btn-sm" onclick="logout()">Logout</button>`
          : `<a href="login.html" class="btn btn-gold btn-sm">Sign In</a>`
        }
      </div>
    </nav>
  `;
}
