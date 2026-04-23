function validateForm() {
    let user = document.forms["player-form"]["username"].value;
    document.forms["player-form"]["username"].value = user.trim(); 
    
    if (user.trim() === ""){
        alert("Name is required!");
        return false;
    }
    return true;
}

function saveUsername() {
    let username = document.forms["player-form"]["username"].value;
    localStorage.setItem("username", username);
}
