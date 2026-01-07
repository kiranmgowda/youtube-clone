const API_KEY = "AIzaSyClNyBofiGsv1nRl5yQztUge3N8EvDWvxg";
const container = document.getElementById("videoContainer");
let nextPageToken = "";
/* ---------- APPLY SAVED THEME ---------- */
if (localStorage.getItem("yt-theme") === "dark") {
  document.body.classList.add("dark");
}

/* ---------- BASIC UI ---------- */
window.onload = () => loadVideos("trending");

function toggleDark() {
  document.body.classList.toggle("dark");
}

function toggleSidebar() {
  document.querySelector(".sidebar").classList.toggle("small");
  document.querySelector("main").classList.toggle("small");
}

/* ---------- NAVIGATION ---------- */
function goHome() {
  location.href = "index.html";
}
function goShorts() {
  location.href = "shorts.html";
}
function goSubs() {
  location.href = "subscriptions.html";
}
function goHistory() {
  location.href = "history.html";
}

function goWatchLater() {
  location.href = "watchlater.html";
}


/* ---------- LOADER ---------- */
function showLoader() {
  container.innerHTML = "";
  for (let i = 0; i < 8; i++) {
    const div = document.createElement("div");
    div.className = "shimmer";
    container.appendChild(div);
  }
}

/* ---------- FETCH VIDEOS ---------- */
async function loadVideos(query) {
  showLoader();

  const res = await fetch(
    `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${query}&type=video&maxResults=12&pageToken=${nextPageToken}&key=${API_KEY}`
  );

  const data = await res.json();
  nextPageToken = data.nextPageToken;
  displayVideos(data.items);
}

/* ---------- SEARCH ---------- */
function searchVideos() {
  const q = document.getElementById("searchInput").value;
  nextPageToken = "";
  loadVideos(q);
}

/* ---------- DISPLAY VIDEOS ---------- */
function displayVideos(videos) {
  container.innerHTML = "";

  videos.forEach(video => {
    const div = document.createElement("div");
    div.className = "video";

    div.innerHTML = `
      <img src="${video.snippet.thumbnails.high.url}">
      <h4>${video.snippet.title}</h4>
      <p>${video.snippet.channelTitle}</p>
    `;

    /* 🔴 IMPORTANT CHANGE */
    div.onclick = () => {
      location.href =
        `watch.html?vid=${video.id.videoId}&cid=${video.snippet.channelId}`;
    };

    container.appendChild(div);
  });
}

/* ---------- INFINITE SCROLL ---------- */
window.addEventListener("scroll", () => {
  if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 100) {
    loadVideos(document.getElementById("searchInput").value || "trending");
  }
});

/* ---------- DARK MODE PERSISTENCE ---------- */

const THEME_KEY = "yt-theme";

/* Apply saved theme on load */
window.onload = () => {
  const savedTheme = localStorage.getItem(THEME_KEY);
  if (savedTheme === "dark") {
    document.body.classList.add("dark");
  }
  loadVideos("trending");
};

/* Toggle theme */
function toggleDark() {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    localStorage.setItem(THEME_KEY, "dark");
  } else {
    localStorage.setItem(THEME_KEY, "light");
  }
}
