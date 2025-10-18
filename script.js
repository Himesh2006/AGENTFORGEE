function searchAgents() {
    let input = document.getElementById("searchInput").value.toLowerCase();
    let cards = document.getElementsByClassName("agent-card");
    for (let i = 0; i < cards.length; i++) {
        let text = cards[i].innerText.toLowerCase();
        cards[i].style.display = text.includes(input) ? "block" : "none";
    }
}

function filterAgents() {
    let filter = document.getElementById("filterSelect").value;
    let cards = document.getElementsByClassName("agent-card");
    for (let i = 0; i < cards.length; i++) {
        let tags = cards[i].getElementsByClassName("agent-tags")[0].innerText.toLowerCase();
        if (filter === "all" || tags.includes(filter) || (filter === "most-starred" && parseInt(cards[i].getElementsByClassName("agent-stats")[0].children[0].textContent.split("⭐")[1]) > 200)) {
            cards[i].style.display = "block";
        } else {
            cards[i].style.display = "none";
        }
    }
}

function showDetails(name, title, description, tags, stars, views, links) {
    document.getElementById("detailName").textContent = name;
    document.getElementById("detailTitle").textContent = title;
    document.getElementById("detailDescription").textContent = description;
    let tagsDiv = document.getElementById("detailTags");
    tagsDiv.innerHTML = tags.map(tag => `<span>${tag}</span>`).join("");
    document.getElementById("detailStats").innerHTML = `⭐ ${stars} 👀 ${views} 🔗 ${links}`;
    document.getElementById("detailsPopup").style.display = "flex";
}

function hideDetails() {
    document.getElementById("detailsPopup").style.display = "none";
}

function showUploadPopup() {
    window.location.href = "upload.html";
}