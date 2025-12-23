const users = JSON.parse(localStorage.getItem("users")) || {};
const currentUser = localStorage.getItem("currentUser");
const mode = localStorage.getItem("listMode");

if (!currentUser || !users[currentUser]) {
    window.location.href = "first_page.html";
}

const title = document.getElementById("title");
const userList = document.getElementById("userList");

// decide which list
let list = [];

if (mode === "followers") {
    title.innerText = "Followers";
    list = users[currentUser].followers;
}

if (mode === "followings") {
    title.innerText = "Following";
    list = users[currentUser].following;
}

// render list
userList.innerHTML = "";

if (list.length === 0) {
    userList.innerHTML = "<li>No users found</li>";
}

list.forEach(username => {
    const li = document.createElement("li");
    li.innerText = username;
    li.style.cursor = "pointer";

    li.onclick = () => {
        localStorage.setItem("profileUser", username);
        window.location.href = "profile.html";
    };

    userList.appendChild(li);
});
