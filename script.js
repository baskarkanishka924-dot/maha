
const correctUsername = "maha";
const correctPassword = "maha123";

let countdownStarted = false;
let cakeCut = false;


// PAGE NAVIGATION
function showPage(pageId) {
    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    document.getElementById(pageId).classList.add("active");
}


// LOGIN
function login() {
    const username =
        document.getElementById("username").value.trim();

    const password =
        document.getElementById("password").value;

    if (
        username.toLowerCase() === correctUsername &&
        password === correctPassword
    ) {
        showPage("birthdayPage");
    } else {
        document.getElementById("loginError").textContent =
            "Oops! Wrong name or password. Try again 💙";
    }
}


// NO BUTTON MOVES AWAY
const noButton = document.getElementById("noButton");

function moveNoButton() {
    const area = document.querySelector(".answer-area");

    const maxX = Math.max(
        0,
        area.clientWidth - noButton.offsetWidth - 20
    );

    const x = Math.random() * maxX - maxX / 2;
    const y = Math.random() * 90 - 45;

    noButton.style.transform =
        `translate(${x}px, ${y}px)`;
}

noButton.addEventListener("pointerenter", moveNoButton);

noButton.addEventListener("touchstart", function(event) {
    event.preventDefault();
    moveNoButton();
}, { passive: false });

noButton.addEventListener("click", function(event) {
    event.preventDefault();
    moveNoButton();
});


// WAIT FUNCTION
function wait(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}


// VOICE ANNOUNCEMENT
function speak(message) {
    if (!("speechSynthesis" in window)) return;

    window.speechSynthesis.cancel();

    const voice = new SpeechSynthesisUtterance(message);
    voice.rate = 0.9;
    voice.pitch = 1.35;
    voice.volume = 1;

    window.speechSynthesis.speak(voice);
}


// COUNTDOWN: 1, 2, 3, OOPS!
async function startCountdown() {
    if (countdownStarted) return;

    countdownStarted = true;

    const countdown =
        document.getElementById("countdown");

    const startButton =
        document.getElementById("startCountdown");

    const instruction =
        document.getElementById("candleInstruction");

    startButton.disabled = true;

    instruction.textContent =
        "Make a wish, Maha! Here we go...";

    for (let number = 1; number <= 3; number++) {
        countdown.textContent = number;
        await wait(1000);
    }

    countdown.textContent = "✨";
    instruction.textContent = "Oops! 🎉";

    // Speak Oops
    speak("Oops!");

    await wait(800);

    // Automatically extinguish all five flames
    document.getElementById("cakeArea")
        .classList.add("candles-out");

    countdown.textContent = "💨";

    document.getElementById("candleStatus").textContent =
        "All five candles are off! 💙";

    instruction.textContent =
        "Yay! Your birthday wish is on its way!";

    await wait(700);

    document.getElementById("cutCakeButton")
        .classList.remove("hidden");

    speak("All the candles are off! Now cut the cake!");
}


// CUT THE CAKE INTO FOUR PIECES
async function cutCake() {
    if (!countdownStarted || cakeCut) return;

    cakeCut = true;

    const cakeImage =
        document.querySelector(".cake-image");

    const cakeSplit =
        document.getElementById("cakeSplit");

    const cutButton =
        document.getElementById("cutCakeButton");

    const instruction =
        document.getElementById("candleInstruction");

    cutButton.disabled = true;

    instruction.textContent =
        "One, two, three... let's cut the cake! 🍰";

    // Hide original cake
    cakeImage.style.visibility = "hidden";

    // Hide candle overlays
    document.querySelectorAll(".candle").forEach(candle => {
        candle.style.display = "none";
    });

    // Show four cake sections
    cakeSplit.classList.remove("hidden");

    void cakeSplit.offsetWidth;
    cakeSplit.classList.add("animate");

    speak("Yay! Happy birthday, Maha!");

    await wait(1700);

    instruction.textContent =
        "Your cake is ready! Enjoy! 💙";

    document.getElementById("continueGiftButton")
        .classList.remove("hidden");
}


// CHOCOLATE DETAILS
const giftDetails = {
    kitkat: {
        name: "KitKat 🍫",
        image: "images/kitkat.jfif"
    },

    darkfantasy: {
        name: "Dark Fantasy 🍪",
        image: "images/darkfantasy.jfif"
    },

    dairymilk: {
        name: "Dairy Milk 💜",
        image: "images/dairymilk.jfif"
    }
};


// OPEN GIFT
function openGift(giftType) {
    const gift = giftDetails[giftType];

    if (!gift) return;

    document.getElementById("productImage").src =
        gift.image;

    document.getElementById("productName").textContent =
        gift.name;

    const reveal =
        document.querySelector(".gift-reveal");

    reveal.style.animation = "none";
    void reveal.offsetWidth;
    reveal.style.animation = "pop 0.7s ease";

    showPage("revealPage");
}
