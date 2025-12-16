var main_2 = document.getElementsByClassName("main_2")[0];
var card = document.getElementsByClassName("card_flipping")[0];
var error1 = document.getElementsByClassName("error1")[0];
var error2 = document.getElementsByClassName("error2")[0];
var username = document.getElementById("username");
var password = document.getElementById("password");
var sign_user = document.getElementById("signup_user");
var sign_create = document.getElementById("signup_create_pass");
var sign_confirm = document.getElementById("signup_confirm_pass");
var login_button = document.getElementsByClassName("login_button")[0];


async function displayLoginPage() {
    main_2.classList.toggle("display");
    card.classList.toggle("display");
    card.setAttribute("style", "animation: slideIn 1s ease-out forwards;")
}

function transform() {
    card.setAttribute("style", "transform: rotateY(0deg) translateX(13%)");
}

function showSignup() {
    card.setAttribute("style", "transform: rotateY(180deg) translateX(-13%)");
    error1.style.display = "none";
    error2.style.display = "none";
}

function showLogin() {
    card.setAttribute("style", "transform: rotateY(0deg) translateX(13%)");
    error1.style.display = "none";
    error2.style.display = "none";
}

var users = [
    {
        user : "Srinivasu",
        pass : "12345"
    },
    {
        user : "Sai",
        pass : "54321"
    },
    {
        user : "Harsha",
        pass : "290805"
    },
];

function error_none(){
    error1.style.display = "none";
    error2.style.display = "none";
}

function login() {
    var bool = users.find((x)=>(x.user===username.value && x.pass===password.value))
    if (bool) {
        // alert("Login successful");
        window.location.href = "../Html/DashBoard.html";
        username.value = "";
        password.value = "";
    } else {
        error1.style.display = "block";
        username.value = "";
        password.value = "";
    }
}

function signup() {
    if (sign_create.value !== sign_confirm.value && sign_confirm.value!=="" && sign_create.value!=="") {
        // alert("error : password mismatch")
        error2.innerHTML="Password Mismatch";
        error2.style.display = "block";
        sign_user.value = "";
        sign_create.value = "";
        sign_confirm.value = "";
    }
    else if(sign_user.value==="" || sign_create.value==="" || sign_confirm.value===""){
        // alert("error : invalid");
        error2.innerHTML="Complete SignUp";
        error2.style.display = "block";
        sign_user.value = "";
        sign_create.value = "";
        sign_confirm.value = "";
    }
    else {
        users.push({user:sign_user.value,pass:sign_confirm.value});
        sign_user.value = "";
        sign_create.value = "";
        sign_confirm.value = "";
        showLogin();
    }
}