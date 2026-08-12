// About page open

let about = document.getElementById("about");

let mainPage = document.getElementById("mainPage");

let aboutPage = document.getElementById("aboutPage");

about.addEventListener("click", function () {

    mainPage.style.display = "none";

    aboutPage.style.display = "flex";

});

// About page back button

let backBtn = document.getElementById("backBtn");

backBtn.addEventListener("click", function(){

    aboutPage.style.display = "none";

    mainPage.style.display = "block";

});

// Open menu

let menu = document.getElementById("menuNav");

let menuPage = document.getElementById("menuPage");

menu.addEventListener("click",function(){

    mainPage.style.display="none";
    menuPage.style.display="flex";

});

// Menu back button

let menuBackBtn=document.getElementById("menuBackBtn");

menuBackBtn.addEventListener("click",function(){

    menuPage.style.display="none";
    mainPage.style.display="block";

});

// Offer menu

let offers = document.getElementById("offers");

let offersPage = document.getElementById("offersPage");

offers.addEventListener("click",function(){

    mainPage.style.display="none";

    offersPage.style.display="block";

});

// Offer back button

let offerBackBtn=document.getElementById("offerBackBtn");

offerBackBtn.addEventListener("click",function(){

    offersPage.style.display="none";

    mainPage.style.display="block";

});

// Open contact

let btn1 = document.querySelector(".btn1")

let contactPage = document.getElementById("contactPage")

btn1.addEventListener("click", function(){

    mainPage.style.display = "none"
    
    contactPage.style.display = "flex"

})

// Contact back button

let contactBackBtn = document.getElementById("contactBackBtn")

contactBackBtn.addEventListener("click", function(){

    contactPage.style.display = "none"

    mainPage.style.display = "block"
})



// ================= SIGNUP PAGE =================

// Signup button
let btn2 = document.querySelector(".btn2");

// Signup page
let signupPage = document.getElementById("signupPage");

btn2.addEventListener("click",function(){
    mainPage.style.display = "none"
    signupPage.style.display = "block"
})


// ================= SIGNUP BACK BUTTON =================

let signupBackBtn = document.getElementById("signupBackBtn");

signupBackBtn.addEventListener("click",function(){
    signupPage.style.display = "none"
    mainPage.style.display = "block"
})


// ================= SIGNUP FORM =================

let signupForm = document.getElementById("signupForm");

signupForm.addEventListener("submit", function (event) {

    // Prevent page refresh
    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;


    // Check password
    if (password !== confirmPassword) {

        signupMessage.textContent = "❌ Passwords do not match";
        signupMessage.style.color = "red";

        return;
    }


    // Create user object
    let userData = {

        name: name,
        email: email,
        phone: phone,
        password: password

    };


    // Success message
    signupMessage.textContent = "✅ Signup Successful!";
    signupMessage.style.color = "green";


  
    signupForm.reset();


    console.log("User Data Saved:", userData);

});

