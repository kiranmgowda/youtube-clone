const params = new URLSearchParams(window.location.search);

const videoId = params.get("vid");
const channelId = params.get("cid");

const player = document.getElementById("player");
const subBtn = document.getElementById("subBtn");

player.src = `https://www.youtube.com/embed/${videoId}`;

/* ---------------- WATCH HISTORY ---------------- */
let history = JSON.parse(localStorage.getItem("history")) || [];

const videoData = {
  videoId,
  channelId,
  watchedAt: new Date().toISOString()
};

if (!history.find(v => v.videoId === videoId)) {
  history.unshift(videoData);
  localStorage.setItem("history", JSON.stringify(history));
}
/* ---------- APPLY SAVED THEME ---------- */
if (localStorage.getItem("yt-theme") === "dark") {
  document.body.classList.add("dark");
}


/* ---------------- WATCH LATER ---------------- */
function addWatchLater() {
  let watchLater = JSON.parse(localStorage.getItem("watchLater")) || [];

  if (!watchLater.find(v => v.videoId === videoId)) {
    watchLater.unshift(videoData);
    localStorage.setItem("watchLater", JSON.stringify(watchLater));
    alert("✅ Added to Watch Later");
  } else {
    alert("Already in Watch Later");
  }
}

/* ---------------- SUBSCRIPTIONS ---------------- */
let subscriptions =
  JSON.parse(localStorage.getItem("subscriptions")) || [];

updateButton();

function toggleSubscription() {
  if (subscriptions.includes(channelId)) {
    subscriptions = subscriptions.filter(id => id !== channelId);
  } else {
    subscriptions.push(channelId);
  }
  localStorage.setItem("subscriptions", JSON.stringify(subscriptions));
  updateButton();
}

function updateButton() {
  if (subscriptions.includes(channelId)) {
    subBtn.innerText = "Subscribed";
    subBtn.style.background = "#ccc";
    subBtn.style.color = "black";
  } else {
    subBtn.innerText = "Subscribe";
    subBtn.style.background = "red";
    subBtn.style.color = "white";
  }
}
