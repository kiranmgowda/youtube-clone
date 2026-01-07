const API_KEY = "AIzaSyClNyBofiGsv1nRl5yQztUge3N8EvDWvxg";
const shortsContainer = document.getElementById("shortsContainer");
/* ---------- APPLY SAVED THEME ---------- */
if (localStorage.getItem("yt-theme") === "dark") {
  document.body.classList.add("dark");
}

async function loadShorts() {
  const res = await fetch(
    `https://www.googleapis.com/youtube/v3/search?part=snippet&q=shorts&type=video&videoDuration=short&maxResults=15&key=${API_KEY}`
  );
  const data = await res.json();

  data.items.forEach(v => {
    const div = document.createElement("div");
    div.className = "short-video";
    div.innerHTML = `
      <iframe 
        src="https://www.youtube.com/embed/${v.id.videoId}"
        allowfullscreen>
      </iframe>
    `;
    shortsContainer.appendChild(div);
  });
}

loadShorts();
