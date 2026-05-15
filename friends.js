function addFriendAndGoBack() {
  const input = document.getElementById("friendInput");
  if (!input) return;

  const name = input.value.trim();

  if (name === "") {
    alert("Enter a name");
    return;
  }

  let friends = JSON.parse(localStorage.getItem("friends")) || [];

  const exists = friends.some(friend => friend.name.toLowerCase() === name.toLowerCase());
  if (exists) {
    alert("Friend already added");
    return;
  }

  const newFriend = {
    name: name,
    currentTimer: "60:00",
    highScore: "60:00"
  };

  friends.push(newFriend);
  localStorage.setItem("friends", JSON.stringify(friends));

  window.location.href = "FriendsPage.html";
}

function renderFriends() {
  const container = document.getElementById("friendsList");
  if (!container) return;

  const friends = JSON.parse(localStorage.getItem("friends")) || [];

  container.innerHTML = "";

  if (friends.length === 0) {
    container.innerHTML = "<p>No friends added yet.</p>";
    return;
  }

  friends.forEach((friend, index) => {
    const card = document.createElement("div");
    card.className = "friendCard";

    card.innerHTML = `
      <h2>${friend.name}</h2>
      <p>Current Timer: ${friend.currentTimer}</p>
      <p>High Score: ${friend.highScore}</p>
      <button onclick="removeFriend(${index})">Remove</button>
    `;

    container.appendChild(card);
  });
}

function removeFriend(index) {
  let friends = JSON.parse(localStorage.getItem("friends")) || [];
  friends.splice(index, 1);
  localStorage.setItem("friends", JSON.stringify(friends));
  renderFriends();
}

window.addEventListener("DOMContentLoaded", renderFriends);