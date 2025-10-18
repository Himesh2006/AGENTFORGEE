document.getElementById("uploadForm").addEventListener("submit", function(e) {
    e.preventDefault();
    const name = e.target.agentName.value;
    const title = e.target.agentTitle.value;
    const description = e.target.description.value;
    const tags = e.target.tags.value.split(",").map(tag => tag.trim());
    const newAgent = {
        name: name,
        title: title,
        description: description,
        tags: tags,
        stars: 0,
        views: 0,
        links: 0
    };
    alert(`Agent "${name}" uploaded successfully with title "${title}" and tags ${tags.join(", ")}.`);
    e.target.reset();
    // Simulate adding to grid (in a real app, this would update the DOM or send to a server)
    const grid = document.getElementById("agentsGrid");
    const card = document.createElement("div");
    card.className = "agent-card";
    card.onclick = () => showDetails(newAgent.name, newAgent.title, newAgent.description, newAgent.tags, newAgent.stars, newAgent.views, newAgent.links);
    card.innerHTML = `
        <div class="agent-icon">🤖</div>
        <div class="agent-name">${name}</div>
        <div class="agent-title">${title}</div>
        <p>${description}</p>
        <div class="agent-tags">${tags.map(tag => `<span>${tag}</span>`).join("")}</div>
        <div class="agent-stats"><span>⭐ ${newAgent.stars}</span><span>👀 ${newAgent.views}</span><span>🔗 ${newAgent.links}</span></div>
    `;
    grid.appendChild(card);
    window.location.href = "index.html";
});