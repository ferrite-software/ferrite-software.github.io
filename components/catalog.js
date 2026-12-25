async function loadComponent(elementId, filePath) {
  try {
    const response = await fetch(filePath);
    if (response.ok) {
      document.getElementById(elementId).innerHTML = await response.text();
    }
  } catch (error) {
    console.error(`Failed to load component ${filePath}:`, error);
  }
}

async function initCatalog() {
  const mainContainer = document.querySelector('main');
  
  const jsonPath = mainContainer.dataset.json;
  const targetId = mainContainer.dataset.container || 'games-list-container';

  if (!jsonPath) return;

  try {
    const response = await fetch(jsonPath);
    const items = await response.json();
    const container = document.getElementById(targetId);
    
    container.innerHTML = items.map(item => {
      const buttonsHTML = (item.links || []).map(link => `
        <a href="${link.url}" target="_blank" style="text-decoration:none">
          <div class="download-btn">
            <div class="btn-cell">
              <span class="btn-text">${link.text}</span>
              <span class="btn-platform" style="color: ${link.platform && link.platform.includes('Android') ? '#00BC00' : '#0078EB'}">
                ${link.platform || ''}
              </span>
            </div>
          </div>
        </a>
      `).join('');

      const statusHTML = item.status ? `<span class="status-tag">${item.status}</span>` : '';

      return `
        <div class="section-container">
          <div class="content-box game-card">
            <div class="game-layout">
              <img src="${item.icon}" class="game-icon" alt="${item.title} icon" />
              <div class="game-details">
                <h2 class="game-title">${item.title} ${statusHTML}</h2>
                <p class="game-desc">${item.description}</p>
              </div>
            </div>
            <div class="game-footer">
              <div class="version-tag">${item.version ? 'Latest update: ' + item.version : item.date || ''}</div>
              <div class="buttons-group">${buttonsHTML}</div>
            </div>
          </div>
        </div>
      `;
    }).join('');
  } catch (error) {
    console.error('Failed to load catalog data:', error);
  }
}

window.addEventListener('DOMContentLoaded', () => {
  loadComponent('site-header', '/components/header.html');
  loadComponent('site-footer', '/components/footer.html');
  initCatalog();
});