const users = JSON.parse(localStorage.getItem("users")) || {};
const posts = JSON.parse(localStorage.getItem("posts")) || [];

const currentUser = localStorage.getItem("currentUser");
const profileUser = localStorage.getItem("profileUser") || currentUser;

document.getElementById("name").innerText = profileUser;

document.getElementById("followerscount").innerText =
    users[profileUser].followers.length;

document.getElementById("followingcount").innerText =
    users[profileUser].following.length;

    
const postCount = posts.filter(p => p.author === profileUser).length;
document.getElementById("postscount").innerText = postCount;
