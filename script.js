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