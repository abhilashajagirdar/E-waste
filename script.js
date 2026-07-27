/* =====================================
   ECO E-WASTE MANAGER
   script.js
===================================== */

// ----------------------------
// Show Different Screens
// ----------------------------

function showScreen(screenId) {

    const screens = document.querySelectorAll(".screen");

    screens.forEach(screen => {
        screen.classList.remove("active");
    });

    document.getElementById(screenId).classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}

// ----------------------------
// Collection Form
// ----------------------------

function submitForm() {

    let name = document.getElementById("name").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let type = document.getElementById("type").value;
    let quantity = document.getElementById("quantity").value;
    let address = document.getElementById("address").value.trim();

    if (name == "") {

        alert("Please enter your name.");
        return;

    }

    if (quantity == "" || quantity <= 0) {

        alert("Please enter a valid quantity.");
        return;

    }

    if (address == "") {

        alert("Please enter the pickup address.");
        return;

    }

    document.getElementById("message").innerHTML =
        "✅ Thank you <b>" + name +
        "</b>!<br><br>Your collection request for <b>" +
        quantity +
        "</b> <b>" +
        type +
        "</b> item(s) has been submitted successfully.<br><br>Our team will contact you soon.";

    document.getElementById("name").value = "";
    document.getElementById("phone").value = "";
    document.getElementById("quantity").value = "";
    document.getElementById("address").value = "";

}

// ----------------------------
// Reward Calculator
// ----------------------------

function reward() {

    let items = parseInt(document.getElementById("items").value);

    let reward = "";

    if (isNaN(items) || items < 1) {

        reward = "Please enter the number of donated items.";

    }

    else if (items >= 30) {

        reward =
        "🏆 <br><br><b>Gold Badge</b><br><br>🌟 Eco Champion!<br>You are making a huge difference.";

    }

    else if (items >= 20) {

        reward =
        "🥈 <br><br><b>Silver Badge</b><br><br>Excellent Work!";

    }

    else if (items >= 10) {

        reward =
        "🥉 <br><br><b>Bronze Badge</b><br><br>Great Job!";

    }

    else if (items >= 5) {

        reward =
        "⭐ <br><br><b>50 Reward Points</b><br><br>Keep Recycling!";

    }

    else {

        reward =
        "Donate at least <b>5 items</b> to start earning rewards.";

    }

    document.getElementById("rewardResult").innerHTML = reward;

}

// ----------------------------
// Welcome Alert
// ----------------------------

window.onload = function () {

    setTimeout(function () {

        alert(
            "🌍 Welcome to Eco E-Waste Manager!\n\nTogether let's make our planet cleaner by recycling electronic waste."
        );

    }, 700);

}

// ----------------------------
// Highlight Active Navigation Button
// ----------------------------

const buttons = document.querySelectorAll("nav button");

buttons.forEach(button => {

    button.addEventListener("click", function () {

        buttons.forEach(btn => {

            btn.style.background = "white";
            btn.style.color = "#0b9444";

        });

        this.style.background = "#0b9444";
        this.style.color = "white";

    });

});

// ----------------------------
// Random Eco Facts
// ----------------------------

const ecoFacts = [

"♻ Recycling one million laptops saves enough energy to power more than 3,500 homes for a year.",

"🌱 Recycling electronic waste helps recover valuable metals like gold, silver and copper.",

"💧 Proper recycling prevents toxic chemicals from polluting water sources.",

"🌎 Every recycled device helps reduce landfill waste and protects wildlife.",

"🔋 Batteries should never be thrown into household bins."

];

function showEcoFact() {

    let random = Math.floor(Math.random() * ecoFacts.length);

    alert(ecoFacts[random]);

}

// ----------------------------
// Show Eco Fact Every 45 Seconds
// ----------------------------

setInterval(showEcoFact, 45000);

// ----------------------------
// Digital Clock
// ----------------------------

function updateClock() {

    let today = new Date();

    let time = today.toLocaleTimeString();

    let clock = document.getElementById("clock");

    if (clock) {

        clock.innerHTML = "🕒 " + time;

    }

}

setInterval(updateClock,1000);

// ----------------------------
// Progress Bar
// ----------------------------

function updateProgress(items){

    let progress=document.getElementById("progress");

    if(progress){

        let percent=Math.min(items*3,100);

        progress.style.width=percent+"%";

    }

}

// ----------------------------
// Confetti Effect
// ----------------------------

function celebrate(){

    document.body.style.background="#eaffea";

    setTimeout(function(){

        document.body.style.background="#edf8ef";

    },400);

}