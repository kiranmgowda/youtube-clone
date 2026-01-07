const API_KEY = "AIzaSyClNyBofiGsv1nRl5yQztUge3N8EvDWvxg";
const params = new URLSearchParams(window.location.search);
const channelId = params.get("cid");
/* ---------- APPLY SAVED THEME ---------- */
if (localStorage.getItem("yt-theme") === "dark") {
  document.body.classList.add("dark");
}

const nameEl = document.getElementById("channelName");
const subsEl = document.getElementById("channelSubs");
const descEl = document.getElementById("channelDesc");
const logoEl = document.getElementById("channelLogo");
const bannerEl = document.getElementById("channelBanner");
const videosContainer = document.getElementById("channelVideos");

/* ---------- LOAD CHANNEL DETAILS ---------- */
async function loadChannel() {
  const res = await fetch(
    `https://www.googleapis.com/youtube/v3/channels?part=snippet,statistics,brandingSettings&id=${channelId}&key=${API_KEY}`
  );
  const data = await res.json();
  const ch = data.items[0];

  nameEl.innerText = ch.snippet.title;
  subsEl.innerText =
    Number(ch.statistics.subscriberCount).toLocaleString() + " subscribers";
  descEl.innerText = ch.snippet.description;

  logoEl.src = ch.snippet.thumbnails.medium.url;
  bannerEl.src =
    ch.brandingSettings.image?.bannerExternalUrl || "";
}

/* ---------- LOAD CHANNEL VIDEOS ---------- */
async function loadChannelVideos() {
  const res = await fetch(
    `https://www.googleapis.com/youtube/v3/search?part=snippet&channelId=${channelId}&maxResults=12&type=video&key=${API_KEY}`
  );
  const data = await res.json();

  data.items.forEach(v => {
    const div = document.createElement("div");
    div.className = "video";

    div.innerHTML = `
      <img src="${v.snippet.thumbnails.high.url}">
      <h4>${v.snippet.title}</h4>
    `;

    div.onclick = () => {
      location.href = `watch.html?vid=${v.id.videoId}&cid=${channelId}`;
    };

    videosContainer.appendChild(div);
  });
}

loadChannel();
loadChannelVideos();
