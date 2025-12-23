const currentUser = localStorage.getItem("currentUser");
if (!currentUser) {
    window.location.href = "first_page.html";
}

const posts = JSON.parse(localStorage.getItem("posts")) || [];
const postList = document.getElementById("postList");

const myPosts = posts.filter(p => p.author === currentUser);

postList.innerHTML = "";

if (myPosts.length === 0) {
    postList.innerHTML = "<p style='text-align:center'>You have no posts</p>";
}

myPosts.forEach(post => {
    const div = document.createElement("div");
    div.className = "post";

    div.innerHTML = `
        <p class="user">@${post.author}</p>
        <p class="text">${post.text}</p>
        <p class="meta">
            ${post.likes.length} likes • ${post.comments.length} comments
        </p>
    `;

    div.querySelector(".user").onclick = () => {
        localStorage.setItem("profileUser", post.author);
        window.location.href = "profile.html";
    };

    postList.appendChild(div);
});
