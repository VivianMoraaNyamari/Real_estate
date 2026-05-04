const typeEmoji = { apartment: '🏢', house: '🏡', villa: '🏰', commercial: '🏬', land: '🌿' };

async function loadProperties() {
  const grid    = document.getElementById('propertyList');
  const tbody   = document.getElementById('adminProperties');
  const statEl  = document.getElementById('statProperties');

  if (grid) {
    const properties = await api.get('/properties');
    if (!properties.length) {
      grid.innerHTML = `<div class="empty-state"><div class="empty-icon">🏠</div><p>No properties listed yet.</p></div>`;
      return;
    }
    grid.innerHTML = properties.map(renderPropertyCard).join('');
  }

  if (tbody) {
    const properties = await api.get('/properties');
    if (statEl) statEl.textContent = properties.length;
    tbody.innerHTML = properties.map(p => `
      <tr>
        <td><strong>${p.title}</strong></td>
        <td>📍 ${p.location}</td>
        <td>$${Number(p.price).toLocaleString()}</td>
        <td>${typeEmoji[p.type] || '🏠'} ${p.type}</td>
        <td><span class="status-badge ${p.status}">${p.status}</span></td>
        <td>
          <button class="btn btn-danger btn-sm" onclick="deleteProperty(${p.id})">Delete</button>
        </td>
      </tr>
    `).join('');
  }
}

function renderPropertyCard(p) {
  const emoji = typeEmoji[p.type] || '🏠';
  const badgeClass = p.status !== 'available' ? p.status : '';
  return `
    <div class="property-card">
      <div class="property-card-img">
        ${emoji}
        <span class="property-badge ${badgeClass}">${p.status}</span>
      </div>
      <div class="property-card-body">
        <h3>${p.title}</h3>
        <div class="property-meta">📍 ${p.location}</div>
        <div class="property-price">$${Number(p.price).toLocaleString()} <span>/ ${p.type}</span></div>
        <div class="property-features">
          <span>🏷️ ${p.type}</span>
          <span>📅 ${new Date(p.created_at).toLocaleDateString()}</span>
        </div>
        <button class="btn btn-gold" style="width:100%;justify-content:center;"
          onclick="openApplyModal(${p.id})">Apply Now →</button>
      </div>
    </div>`;
}

async function deleteProperty(id) {
  if (!confirm('Delete this property?')) return;
  await api.delete('/properties/' + id);
  loadAdminProperties();
  showToast('🗑️ Property deleted');
}

async function loadAdminProperties() {
  document.getElementById('adminProperties').innerHTML = '';
  await loadProperties();
}

loadProperties();
