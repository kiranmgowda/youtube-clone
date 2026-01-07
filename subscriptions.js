const API_KEY = "AIzaSyClNyBofiGsv1nRl5yQztUge3N8EvDWvxg";
const container = document.getElementById("subsContainer");

let subscriptions =
  JSON.parse(localStorage.getItem("subscriptions")) || [];

if (subscriptions.length === 0) {
  container.innerHTML = "<p style='padding:20px;'>No subscriptions yet</p>";
}
/* ---------- APPLY SAVED THEME ---------- */
if (localStorage.getItem("yt-theme") === "dark") {
  document.body.classList.add("dark");
}


async function loadSubscriptions() {
  container.innerHTML = "";

  for (let channelId of subscriptions) {
    const res = await fetch(
      `https://www.googleapis.com/youtube/v3/channels?part=snippet,statistics&id=${channelId}&key=${API_KEY}`
    );
    const data = await res.json();
    if (!data.items.length) continue;

    const ch = data.items[0];

    const div = document.createElement("div");
    div.className = "channel-card";

    div.innerHTML = `
      <img src="${ch.snippet.thumbnails.medium.url}">
      <div class="channel-info">
        <h3>${ch.snippet.title}</h3>
        <p>${Number(ch.statistics.subscriberCount).toLocaleString()} subscribers</p>
        <button class="unsub-btn">Unsubscribe</button>
      </div>
    `;

    /* OPEN CHANNEL PAGE */
    div.querySelector("img").onclick = () => {
      location.href = `channel.html?cid=${channelId}`;
    };

    /* UNSUBSCRIBE */
    div.querySelector(".unsub-btn").onclick = (e) => {
      e.stopPropagation();
      unsubscribe(channelId);
    };

    container.appendChild(div);
  }
}

function unsubscribe(id) {
  subscriptions = subscriptions.filter(cid => cid !== id);
  localStorage.setItem("subscriptions", JSON.stringify(subscriptions));
  loadSubscriptions();
}

loadSubscriptions();
