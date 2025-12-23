const mode = localStorage.getItem("searchMode");
const h1 = document.getElementById("h1");
const currentUser = localStorage.getItem("currentUser");
const list = document.querySelector(".list ul");
const noResult = document.getElementById("p");

if (mode === "peoples") {
    document.title = "search peoples";
    h1.innerText = "search peoples";
} 
else if (mode === "posts") {
    document.title = "search posts";
    h1.innerText = "search posts";
}
function find() {
    const input = document.getElementById("searchinput").value.trim().toLowerCase();
    if (input === "") return;

    const users = JSON.parse(localStorage.getItem("users")) || {};

    list.innerHTML = "";
    noResult.style.display = "none";

    if (mode === "peoples") {
        let count = 0;

        for (let username in users) {
            if (
                username.toLowerCase().includes(input) &&
                username !== currentUser
            ) {
                count++;

                const li = document.createElement("li");

                // username span
                const nameSpan = document.createElement("span");
                nameSpan.innerText = username;
                nameSpan.style.marginRight = "10px";
                nameSpan.style.cursor = "pointer";

                // redirect to profile on name click
                nameSpan.onclick = () => {
                    localStorage.setItem("profileUser", username);
                    window.location.href = "profile.html";
                };

                // follow / following button
                const btn = document.createElement("button");
                btn.className = "follow-btn";

                // initial state
                const isFollowing =
                    users[currentUser].following.includes(username);

                if (isFollowing){
                    btn.innerText = "Following";
                }else{
                    btn.innerText = "Follow";
                }

                btn.onclick = (e) => {
                    e.stopPropagation(); // prevent profile redirect

                    const users = JSON.parse(localStorage.getItem("users"));

                    if (users[currentUser].following.includes(username)) {
                        // UNFOLLOW
                        users[currentUser].following =
                            users[currentUser].following.filter(u => u !== username);

                        users[username].followers =
                            users[username].followers.filter(u => u !== currentUser);

                        btn.innerText = "Follow";
                    } else {
                        // FOLLOW
                        users[currentUser].following.push(username);
                        users[username].followers.push(currentUser);

                        btn.innerText = "Following";
                    }

                    localStorage.setItem("users", JSON.stringify(users));
                };

                li.appendChild(nameSpan);
                li.appendChild(btn);
                list.appendChild(li);
            }
        }

        if (count === 0) {
            noResult.style.display = "block";
        }
    }

    else if (mode === "posts") {
        const posts = JSON.parse(localStorage.getItem("posts")) || [];
        let count = 0;

        posts.forEach(post => {
            if (post.text.toLowerCase().includes(input)) {
                count++;

                const li = document.createElement("li");

                li.innerHTML = `
                    <p><b>@${post.author}</b></p>
                    <p>${post.text}</p>
                    <p style="font-size:14px">
                        ${post.likes.length} likes • ${post.comments.length} comments
                    </p>
                `;

                li.querySelector("b").onclick = () => {
                    localStorage.setItem("profileUser", post.author);
                    window.location.href = "profile.html";
                };

                list.appendChild(li);
            }
        });

        if (count === 0) {
            noResult.style.display = "block";
        }
    }

}
