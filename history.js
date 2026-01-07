/* ---------- APPLY SAVED THEME ---------- */
if (localStorage.getItem("yt-theme") === "dark") {
  document.body.classList.add("dark");
}
const container = document.getElementById("historyContainer");
const history =
  JSON.parse(localStorage.getItem("history")) || [];

if (history.length === 0) {
  container.innerHTML = "<p style='padding:20px;'>No history yet</p>";
}

history.forEach(id => {
  const iconst container = document.getElementById("historyContainer");
const history = JSON.parse(localStorage.getItem("history")) || [];

if (history.length === 0) {
  container.innerHTML = "<p style='padding:20px;'>No history yet</p>";
}

history.forEach(v => {
  const card = document.createElement("div");
  card.className = "video-card-small";

  card.innerHTML = `
    <img src="https://img.youtube.com/vi/${v.videoId}/hqdefault.jpg">
    <div>
      <h4>${v.videoId}</h4>
      <p>Watched</p>
    </div>
  `;

  card.onclick = () => {
    location.href = `watch.html?vid=${v.videoId}&cid=${v.channelId}`;
  };

  container.appendChild(card);
});
frame = document.createElement("iframe");
  iframe.src = `https://www.youtube.com/embed/${id}`;
  iframe.width = "300";
  iframe.height = "180";
  iframe.style.margin = "10px";
  container.appendChild(iframe);
});
