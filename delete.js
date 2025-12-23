const users = JSON.parse(localStorage.getItem("users")) || {};
const currentUser = localStorage.getItem("currentUser");

if (!currentUser || !users[currentUser]) {
    window.location.href = "first_page.html";
}

const confirmBtn = document.getElementById("confirm");
const cancelBtn = document.getElementById("cancel");
const pwdInput = document.getElementById("pwd");


cancelBtn.onclick = () => {
    window.location.href = "feed.html";
};


confirmBtn.onclick = () => {
    const enteredPwd = pwdInput.value;

    if (enteredPwd !== users[currentUser].password) {
        alert("Incorrect password");
        return;
    }

    // Remove user from followers/following of others
    for (let username in users) {
        users[username].followers =
            users[username].followers.filter(u => u !== currentUser);

        users[username].following =
            users[username].following.filter(u => u !== currentUser);
    }

    // Remove user's posts
    let posts = JSON.parse(localStorage.getItem("posts")) || [];
    posts = posts.filter(post => post.author !== currentUser);
    localStorage.setItem("posts", JSON.stringify(posts));

    // Delete user account
    delete users[currentUser];
    localStorage.setItem("users", JSON.stringify(users));

    // Clear session
    localStorage.removeItem("currentUser");
    localStorage.removeItem("profileUser");

    alert("Account deleted successfully");

    // Redirect to landing page
    window.location.href = "first_page.html";
};
