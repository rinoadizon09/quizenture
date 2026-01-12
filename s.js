// Player data
const players = [
  { name: "OCCIANO", score: 850 },
  { name: "HAMILTON", score: 660 },
  { name: "ELIZA", score: 400 },
  { name: "PEGGY", score: 323 },
];

// Sort by score descending
players.sort((a, b) => b.score - a.score);

// Get top 4 (in case you add more players later)
const top4 = players.slice(0, 4);

// Get the list container
const list = document.getElementById("list");

// Decide which image to use per rank
function medalSrc(rank) {
  if (rank === 1) return "images/1st.jpg"; // trophy
  if (rank === 2) return "images/2nd.jpg"; // silver
  if (rank === 3) return "images/3rd.jpg"; // bronze
  return "images/last.jpg";                 // blue medal
}

// Build each row
top4.forEach((p, i) => {
  const rank = i + 1;

  const row = document.createElement("div");
  row.className = "row";

  row.innerHTML = `
    <div class="left">
      <img class="medal" src="${medalSrc(rank)}" alt="Rank ${rank} medal">
      <div class="rankNum">${rank}</div>
    </div>

    <div class="rightWrap">
      <div class="name">${p.name}</div>
      <div class="score">${p.score}</div>
    </div>
  `;

  list.appendChild(row);
})