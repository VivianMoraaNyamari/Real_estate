async function loadProjects() {
  const grid   = document.getElementById('projectList');
  const tbody  = document.getElementById('adminProjects');
  const statEl = document.getElementById('statProjects');

  const projects = await api.get('/projects');

  if (grid) {
    if (!projects.length) {
      grid.innerHTML = `<div class="empty-state"><div class="empty-icon">🏗️</div><p>No projects available yet.</p></div>`;
      return;
    }
    grid.innerHTML = projects.map(p => `
      <div class="project-card">
        <div class="project-icon">🏗️</div>
        <h3>${p.title}</h3>
        <p>${p.description || 'No description provided.'}</p>
        <div class="project-footer">
          <span style="font-weight:600;color:var(--navy);">$${Number(p.budget).toLocaleString()}</span>
          <span class="status-badge ${p.status}">${p.status}</span>
        </div>
      </div>
    `).join('');
  }

  if (tbody) {
    if (statEl) statEl.textContent = projects.length;
    tbody.innerHTML = projects.map(p => `
      <tr>
        <td><strong>${p.title}</strong></td>
        <td>${p.description || '—'}</td>
        <td>$${Number(p.budget).toLocaleString()}</td>
        <td><span class="status-badge ${p.status}">${p.status}</span></td>
        <td>
          <button class="btn btn-danger btn-sm" onclick="deleteProject(${p.id})">Delete</button>
        </td>
      </tr>
    `).join('');
  }
}

async function deleteProject(id) {
  if (!confirm('Delete this project?')) return;
  await api.delete('/projects/' + id);
  loadAdminProjects();
  showToast('🗑️ Project deleted');
}

async function loadAdminProjects() {
  document.getElementById('adminProjects').innerHTML = '';
  await loadProjects();
}

loadProjects();
