let form = document.querySelector("#loginForm");
form.addEventListener("submit", (e) => {

    e.preventDefault();

    //check if email and password are valid or not
    let email = document.querySelector("#emailInput").value;
    if (!email.includes("@") || !email.includes(".")) {
        alert("Email is invalid!");
        return;  //gives alert and stops here unless valid 
    }

    let pw = document.querySelector("#pwInput").value;
    if (pw.length < 6 || pw.length > 12) {
        alert("Password length should be 6-12");
        return;   //gives alert and stops here unless valid 
    }


    //stores the email and password in local storage of web browser if remember me is checked
    let remember = document.querySelector("#remember");
    if (remember.checked) {
        localStorage.setItem("email", email);
        localStorage.setItem("password", pw);
    }
    else {
        localStorage.removeItem("email");
        localStorage.removeItem("password");
        
    }


    alert("Login successful!");
    window.location.href = "home.html";  // redirect if valid
});

//the saved email and password shows up in the input fields even if the page is reloaded due to this function
window.onload = () => {
        document.querySelector("#emailInput").value = localStorage.getItem("email") || "";
        document.querySelector("#pwInput").value = localStorage.getItem("password") || "";
    }