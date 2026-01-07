const container = document.getElementById("watchLaterContainer");
const watchLater = JSON.parse(localStorage.getItem("watchLater")) || [];
/* ---------- APPLY SAVED THEME ---------- */
if (localStorage.getItem("yt-theme") === "dark") {
  document.body.classList.add("dark");
}

if (watchLater.length === 0) {
  container.innerHTML = "<p style='padding:20px;'>No videos saved</p>";
}

watchLater.forEach(v => {
  const card = document.createElement("div");
  card.className = "video-card-small";

  card.innerHTML = `
    <img src="https://img.youtube.com/vi/${v.videoId}/hqdefault.jpg">
    <div>
      <h4>${v.videoId}</h4>
      <p>Saved</p>
    </div>
  `;

  card.onclick = () => {
    location.href = `watch.html?vid=${v.videoId}&cid=${v.channelId}`;
  };

  container.appendChild(card);
});
