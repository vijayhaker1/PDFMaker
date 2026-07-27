// PDFForge — ToolCard Component

export function renderToolCard(tool, index) {
  const card = document.createElement('a');
  card.className = `tool-card animate-fade-in-up stagger-${Math.min(index % 8 + 1, 8)}`;
  card.href = `#/tool/${tool.id}`;
  card.id = `tool-card-${tool.id}`;
  card.innerHTML = `
    <div class="tool-card-icon" style="background:${tool.color}18;color:${tool.color}">
      <span>${tool.icon}</span>
    </div>
    <div class="tool-card-title">${tool.name}</div>
    <div class="tool-card-desc">${tool.desc}</div>
  `;
  return card;
}
