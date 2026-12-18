const openButton = document.getElementById("openButton");
const envelopeScreen = document.getElementById("envelopeScreen");
const websiteContent = document.getElementById("websiteContent");
const finalOverlay = document.getElementById("finalOverlay");

const birthdaySong = document.getElementById("birthdaySong");
const birthdayVideo = document.querySelector(".video-frame video");

openButton.addEventListener("click", () => {
    birthdaySong.volume = 0.5;

    birthdaySong.play().catch(error => {
        console.log("The song could not play:", error);
    });

    envelopeScreen.style.opacity = "0";
    envelopeScreen.style.transform = "scale(0.9)";

    setTimeout(() => {
        envelopeScreen.hidden = true;
        websiteContent.hidden = false;

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }, 800);
});

// Pause background music when the video starts
birthdayVideo.addEventListener("play", () => {
    birthdaySong.pause();
});

// Resume background music when the video is paused
birthdayVideo.addEventListener("pause", () => {
    birthdaySong.play().catch(error => {
        console.log("The song could not resume:", error);
    });
});

// Resume background music when the video ends
birthdayVideo.addEventListener("ended", () => {
    birthdaySong.play().catch(error => {
        console.log("The song could not resume:", error);
    });
});

function scrollToSection(sectionId) {
    document.getElementById(sectionId).scrollIntoView({
        behavior: "smooth"
    });
}

function showFinalMessage() {
    finalOverlay.hidden = false;
}

function closeFinalMessage() {
    finalOverlay.hidden = true;
}

finalOverlay.addEventListener("click", (event) => {
    if (event.target === finalOverlay) {
        closeFinalMessage();
    }
});