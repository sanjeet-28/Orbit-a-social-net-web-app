
document.getElementById("showPostBox").onclick = () => {
    document.getElementById("postBox").classList.toggle("hidden");
};

// show/hide extra comments
document.querySelectorAll(".toggle-comments").forEach(btn => {
    btn.onclick = () => {
        let more = btn.closest(".post")
                        .querySelector(".more-comments");
        if (more) more.classList.toggle("hidden");
    };
});

//   AUTH CHECK
const currentUser = localStorage.getItem("currentUser");
if (!currentUser) {
    window.location.href = "first_page.html";
}

////////////
function getUsers() {
    return JSON.parse(localStorage.getItem("users")) || {};
}

function saveUsers(users) {
    localStorage.setItem("users", JSON.stringify(users));
}

function getPosts() {
    return JSON.parse(localStorage.getItem("posts")) || [];
}

function savePosts(posts) {
    localStorage.setItem("posts", JSON.stringify(posts));
}

//   SEARCH DROPDOWN
const searchDropdown = document.querySelector(".dropdown2");

if (searchDropdown) {
    searchDropdown.addEventListener("click", (e) => {
        if (e.target.tagName === "LI") {
            if (e.target.innerText === "search peoples") {
                localStorage.setItem("searchMode", "peoples");
                window.location.href = "search.html";
            }
            if (e.target.innerText === "search posts") {
                localStorage.setItem("searchMode", "posts");
                window.location.href = "search.html";
            }
        }
    });
}

//   MENU DROPDOWN
const menuDropdown = document.querySelector(".dropdown1");

if (menuDropdown) {
    menuDropdown.addEventListener("click", (e) => {
        if (e.target.tagName !== "LI") return;

        const action = e.target.innerText;

        if (action === "profile") {
            localStorage.setItem("profileUser", currentUser);
            window.location.href = "profile.html";
        }

        if (action === "logout") {
            const confirmLogout = confirm("Are you sure you want to logout?");

            if (confirmLogout) {
                localStorage.removeItem("currentUser");
                localStorage.removeItem("profileUser");
                window.location.href = "first_page.html";
            }
        }
        if (action === "followers") {
            localStorage.setItem("listMode", "followers");
            window.location.href = "list.html";
        }

        if (action === "followings") {
            localStorage.setItem("listMode", "followings");
            window.location.href = "list.html";
        }
        if (action === "your posts") {
            localStorage.setItem("listMode", "yourPosts");
            window.location.href = "your_posts.html";
        }
        if (action === "delete account") {
            window.location.href = "delete.html";
        }
    });
}


//   PROFILE PICTURE CLICK
const profilePic = document.getElementById("profilepic");

if (profilePic) {
    profilePic.addEventListener("click", () => {
        localStorage.setItem("profileUser", currentUser);
        window.location.href = "profile.html";
    });
}

//   ADD POST
const addPostBtn = document.getElementById("showPostBox");
const postBox = document.getElementById("postBox");

if (addPostBtn && postBox) {
    addPostBtn.onclick = () => {
        postBox.classList.toggle("hidden");
    };
}

const postTextarea = postBox?.querySelector("textarea");
const postSubmitBtn = postBox?.querySelector("button");

if (postSubmitBtn && postTextarea) {
    postSubmitBtn.onclick = () => {
        const text = postTextarea.value.trim();
        if (text === "") return;

        const posts = getPosts();

        posts.unshift({
            id: Date.now(),
            author: currentUser,
            text: text,
            likes: [],
            comments: [],
            timestamp: Date.now()
        });

        savePosts(posts);
        postTextarea.value = "";
        renderFeed();
    };
}

//   RENDER FEED
const feed = document.getElementById("feed");

function renderFeed() {
    if (!feed) return;

    let posts = getPosts();

    posts = posts
        .map(post => ({
            ...post,
            score: computePostScore(post)
        }))
        .sort((a, b) => b.score - a.score);

    feed.innerHTML = "";

    posts.forEach(post => {
        const postDiv = document.createElement("div");
        postDiv.className = "post";

        postDiv.innerHTML = `
            <p class="post-user">@${post.author}</p>
            <p class="post-text">${post.text}</p>

            <div class="post-actions">
                <button class="like-btn" data-id="${post.id}">Like</button>
                <span>${post.likes.length} likes</span>

                <button class="toggle-comments">Comments</button>
                <span>${post.comments.length} comments</span>
            </div>

            <div class="comments">
                ${post.comments.slice(0,2).map(c =>
                    `<p><b>@${c.user}:</b> ${c.text}</p>`
                ).join("")}

                <div class="more-comments hidden">
                    ${post.comments.slice(2).map(c =>
                        `<p><b>@${c.user}:</b> ${c.text}</p>`
                    ).join("")}
                </div>

                <div class="add-comment">
                    <input type="text" placeholder="Write a comment..." />
                    <button data-id="${post.id}">Add Comment</button>
                </div>
            </div>
        `;

        postDiv.querySelector(".post-user").onclick = () => {
            localStorage.setItem("profileUser", post.author);
            window.location.href = "profile.html";
        };

        feed.appendChild(postDiv);
    });
}


//   LIKE & COMMENT HANDLERS
document.addEventListener("click", (e) => {

    // LIKE
    if (e.target.classList.contains("like-btn")) {
        const postId = Number(e.target.dataset.id);
        
        const posts = getPosts();
        const post = posts.find(p => p.id === postId);

        if (!post.likes.includes(currentUser)) {
            post.likes.push(currentUser);
            savePosts(posts);
            renderFeed();
        }
    }

    // TOGGLE COMMENTS
    if (e.target.classList.contains("toggle-comments")) {
        const postDiv = e.target.closest(".post");
        const more = postDiv.querySelector(".more-comments");
        if (more) more.classList.toggle("hidden");
    }

    // ADD COMMENT
    if (e.target.innerText === "Add Comment") {
        const postId = Number(e.target.dataset.id);
        const input = e.target.previousElementSibling;
        const text = input.value.trim();
        if (text === "") return;

        const posts = getPosts();
        const post = posts.find(p => p.id === postId);

        post.comments.push({
            user: currentUser,
            text: text
        });

        savePosts(posts);
        renderFeed();
    }
});


//   INITIAL LOAD
renderFeed();


function computePostScore(post) {
    const now = Date.now();

    const ageInMinutes = (now - post.timestamp) / (1000 * 60);
    const recencyScore = Math.max(0, 1000 - ageInMinutes);

    const likesScore = post.likes.length * 100;
    const commentsScore = post.comments.length * 150;

    const users = JSON.parse(localStorage.getItem("users")) || {};
    const currentUser = localStorage.getItem("currentUser");

    let authorPriority = 0;
    if (
        users[currentUser] &&
        users[currentUser].following.includes(post.author)
    ) {
        authorPriority = 500;
    }

    return recencyScore + likesScore + commentsScore + authorPriority;
}


