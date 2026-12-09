const projectGalleries = document.querySelectorAll("[data-image-carousel]");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

projectGalleries.forEach((gallery) => {
    const image = gallery.querySelector(".project-image");
    const images = gallery.dataset.images.split("|");
    const projectName = gallery.dataset.projectName;

    if (!image || images.length < 2 || prefersReducedMotion) {
        return;
    }

    let currentIndex = 0;
    let isPaused = false;
    let fadeTimeout;

    const changeImage = () => {
        if (isPaused || document.hidden) {
            return;
        }

        const nextIndex = (currentIndex + 1) % images.length;

        image.classList.add("is-fading");

        fadeTimeout = window.setTimeout(() => {
            currentIndex = nextIndex;
            image.src = images[currentIndex];
            image.alt = `Captura ${currentIndex + 1} de ${projectName}`;
            image.classList.remove("is-fading");
        }, 350);
    };

    window.setInterval(changeImage, 5000);

    gallery.addEventListener("mouseenter", () => {
        isPaused = true;
        window.clearTimeout(fadeTimeout);
        image.classList.remove("is-fading");
    });

    gallery.addEventListener("mouseleave", () => {
        isPaused = false;
    });

    gallery.addEventListener("focusin", () => {
        isPaused = true;
        window.clearTimeout(fadeTimeout);
        image.classList.remove("is-fading");
    });

    gallery.addEventListener("focusout", (event) => {
        if (!gallery.contains(event.relatedTarget)) {
            isPaused = false;
        }
    });

    document.addEventListener("visibilitychange", () => {
        if (document.hidden) {
            window.clearTimeout(fadeTimeout);
            image.classList.remove("is-fading");
        }
    });
});