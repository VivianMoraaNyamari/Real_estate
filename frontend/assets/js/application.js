async function loadMyApplications() {
  const container = document.getElementById('applicationList');
  if (!container) return;

  const apps = await api.get('/applications/mine');
  if (!apps.length) {
    container.innerHTML = `<div class="empty-state"><div class="empty-icon">📋</div><p>You haven't applied to any properties yet.</p></div>`;
    return;
  }
  container.innerHTML = apps.map(a => `
    <div class="app-card">
      <div class="app-card-info">
        <h4>Property #${a.property_id}</h4>
        <p>${a.message}</p>
        <p style="font-size:0.78rem;color:var(--muted);margin-top:0.25rem;">
          Applied on ${new Date(a.created_at).toLocaleDateString()}
        </p>
      </div>
      <div class="app-card-actions">
        <span class="status-badge ${a.status}">${a.status}</span>
      </div>
    </div>
  `).join('');
}

async function loadAllApplications() {
  const tbody  = document.getElementById('adminApplications');
  const statEl = document.getElementById('statApplications');
  const pendEl = document.getElementById('statPending');
  if (!tbody) return;

  const apps = await api.get('/applications');
  if (statEl) statEl.textContent = apps.length;
  if (pendEl) pendEl.textContent = apps.filter(a => a.status === 'pending').length;

  tbody.innerHTML = apps.map(a => `
    <tr>
      <td>User #${a.user_id}</td>
      <td>Property #${a.property_id}</td>
      <td>${a.message}</td>
      <td><span class="status-badge ${a.status}">${a.status}</span></td>
      <td>
        ${a.status === 'pending' ? `
          <button class="btn btn-success btn-sm" onclick="updateAppStatus(${a.id},'approved')">Approve</button>
          <button class="btn btn-danger btn-sm" onclick="updateAppStatus(${a.id},'rejected')">Reject</button>
        ` : '—'}
      </td>
    </tr>
  `).join('');
}

async function updateAppStatus(id, status) {
  await api.patch('/applications/' + id + '/status', { status });
  loadAllApplications();
  showToast(status === 'approved' ? '✅ Application approved' : '❌ Application rejected',
    status === 'approved' ? 'success' : 'error');
}

loadMyApplications();
loadAllApplications();
