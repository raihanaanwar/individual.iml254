
document.addEventListener("DOMContentLoaded", function () {

    /* =================================
       PAGE TRANSITION
    ================================= */

    const transition = document.createElement("div");
    transition.className = "page-transition";
    document.body.appendChild(transition);

    setTimeout(function () {
        document.body.classList.add("is-ready");
    }, 100);

    window.addEventListener("pageshow", function () {
        document.body.classList.remove("is-leaving");
        document.body.classList.add("is-ready");
    });

    document.querySelectorAll("a[href]").forEach(function (link) {

        link.addEventListener("click", function (event) {

            const url = new URL(link.href, window.location.href);

            if (
                link.target === "_blank" ||
                link.hasAttribute("download") ||
                url.origin !== window.location.origin ||
                url.pathname === window.location.pathname ||
                url.hash !== "" ||
                link.getAttribute("href").startsWith("javascript:")
            ) {
                return;
            }

            event.preventDefault();

            document.body.classList.remove("is-ready");
            document.body.classList.add("is-leaving");

            setTimeout(function () {
                window.location.href = link.href;
            }, 400);

        });

    });


    /* =================================
       FLOATING FLOWERS
    ================================= */

    const flowers = ["🌼", "🌻", "🌸", "🌷", "✿"];

    for (let i = 0; i < 12; i++) {

        const flower = document.createElement("div");

        flower.className = "floating-flower";
        flower.textContent =
            flowers[Math.floor(Math.random() * flowers.length)];

        flower.style.left = Math.random() * 100 + "vw";
        flower.style.fontSize = (16 + Math.random() * 15) + "px";
        flower.style.animationDuration = (12 + Math.random() * 15) + "s";
        flower.style.animationDelay = (-Math.random() * 20) + "s";

        document.body.appendChild(flower);

    }


    /* =================================
       SPARKLE CURSOR
    ================================= */

    let sparkleCounter = 0;

    document.addEventListener("pointermove", function (event) {

        sparkleCounter++;

        if (sparkleCounter % 4 !== 0) return;

        const sparkle = document.createElement("span");

        sparkle.className = "cursor-sparkle";
        sparkle.textContent = Math.random() > 0.5 ? "✦" : "✧";

        sparkle.style.left = event.clientX + "px";
        sparkle.style.top = event.clientY + "px";

        document.body.appendChild(sparkle);

        setTimeout(function () {
            sparkle.remove();
        }, 800);

    });



    /* =================================
       SURPRISE BUTTON
    ================================= */

    const surpriseButton = document.createElement("button");

    surpriseButton.className = "surprise-button";
    surpriseButton.textContent = "🎁 Surprise Me!";

    document.body.appendChild(surpriseButton);


    const surpriseOverlay = document.createElement("div");

    surpriseOverlay.className = "surprise-overlay";

    surpriseOverlay.innerHTML = `
        <div class="surprise-card">

            <button class="surprise-close"
                    aria-label="Close">&times;</button>

            <div class="surprise-decoration">🌻 ♡ 🌼</div>

            <h2>A Little Reminder</h2>

            <p>
                You are growing at your own pace.
                Keep collecting beautiful memories,
                enjoying little moments and being yourself.
            </p>

            <p>
                Your story is special. Never forget that! ♡
            </p>

            <div class="surprise-decoration">✨ 🌷 ✨</div>

        </div>
    `;

    document.body.appendChild(surpriseOverlay);


    surpriseButton.addEventListener("click", function () {
        surpriseOverlay.classList.add("show");
    });


    surpriseOverlay.querySelector(".surprise-close")
        .addEventListener("click", function () {
            surpriseOverlay.classList.remove("show");
        });


    surpriseOverlay.addEventListener("click", function (event) {

        if (event.target === surpriseOverlay) {
            surpriseOverlay.classList.remove("show");
        }

    });


    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {
            surpriseOverlay.classList.remove("show");
        }

    });

const photos = document.querySelectorAll(".snapshot-item img");
const popup = document.getElementById("imagePopup");
const popupImage = document.getElementById("popupImage");

photos.forEach(photo => {
    photo.addEventListener("click", function() {
        popupImage.src = this.src;
        popup.style.display = "flex";
    });
});

function closeImage() {
    popup.style.display = "none";
}

popup.addEventListener("click", function(event) {
    if (event.target === popup) {
        closeImage();
    }
});

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        closeImage();
    }
});

/* SNAPSHOTS IMAGE POPUP */

const photos = document.querySelectorAll(".snapshot-item img");
const popup = document.getElementById("imagePopup");
const popupImage = document.getElementById("popupImage");

photos.forEach(photo => {
    photo.addEventListener("click", function() {
        popupImage.src = this.src;
        popup.style.display = "flex";
    });
});

function closeImage() {
    popup.style.display = "none";
}

if (popup) {
    popup.addEventListener("click", function(event) {
        if (event.target === popup) {
            closeImage();
        }
    });
}

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape" && popup) {
        closeImage();
    }
});

});
