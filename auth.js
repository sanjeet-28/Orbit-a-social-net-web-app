
function getUsers(){
    return JSON.parse(localStorage.getItem("users")) || {};
}
function saveUsers(users){
    localStorage.setItem("users", JSON.stringify(users));
}

function signUp(){
    let username = document.getElementById("input1").value.trim();
    let pass = document.getElementById("input2").value;
    let confPass = document.getElementById("input3").value;

    let users = getUsers();

    if (username === "" || pass === "" || confPass === ""){
        alert("all fields are required");
        return;
    }
    if (username.length < 5){
        alert("username must have atleast 5 characters");
        return;
    }
    if (pass.length < 5){
        alert("password must have atleast 5 characters");
        return;   
    }
    if (users[username]){
        alert("username already exists");
        return;
    }
    if (pass !== confPass){
        alert("passwords do not match");
        return;
    }

    users[username] = {
        password : pass,
        followers : [],
        following : [],
        posts : []
    }

    saveUsers(users);

    alert("signup succesfull! you can now sign in");
    
    setTimeout(() => {
        window.location.href = "first_page.html";
    }, 1000);
}   

function signIn(){
    let username = document.getElementById("input1").value.trim();
    let pass = document.getElementById("input2").value;

    let users = getUsers();

    if (username === "" || pass === ""){
        alert("all fields are required");
        return;
    }
    if (!users[username]){  
        alert("username doesn't exist");
        return;
    }
    if (users[username].password !== pass){
        alert("incorrect password");
        return;
    }

    // login success
    localStorage.setItem("currentUser", username);
    alert("login succesfull");
    window.location.href = "feed.html";
}