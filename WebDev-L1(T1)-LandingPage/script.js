document.getElementById("exploreBtn").addEventListener("click", () => {

    document
        .getElementById("products")
        .scrollIntoView({
            behavior: "smooth"
        });

});

const subscribeBtn = document.querySelector(".subscribe-box button");

subscribeBtn.addEventListener("click", () => {

    const email =
        document.querySelector(".subscribe-box input").value;

    if(email === ""){
        alert("Please enter your email.");
    }
    else{
        alert("Welcome to NYRA Beauty!");
    }

});