function createPropertyCard(property) {
  const card = document.createElement('div');
  card.className = 'card';
  card.innerHTML = `
    <h3>${property.title}</h3>
    <p>${property.location}</p>
    <p>$${property.price} — ${property.type}</p>
    <p>Status: ${property.status}</p>
    <button onclick="applyToProperty(${property.id})">Apply</button>
  `;
  return card;
}
