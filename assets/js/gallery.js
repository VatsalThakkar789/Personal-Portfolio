
document.addEventListener("DOMContentLoaded", function () {

    const slideshows = document.querySelectorAll(".slideshow");

    slideshows.forEach(function (slideshow) {

        const slides = slideshow.querySelectorAll(".slide");
        const nextButton = slideshow.querySelector(".next");
        const prevButton = slideshow.querySelector(".prev");

        const currentCounter = slideshow.querySelector("#currentSlide");
        const totalCounter = slideshow.querySelector("#totalSlides");

        if (slides.length === 0 || !nextButton || !prevButton) {
            return;
        }

        let currentIndex = 0;
        let autoplay;

        // Settings
        const interval = 2000; // 2 seconds

        // Set image counter
        if (totalCounter) {
            totalCounter.textContent = slides.length;
        }

        // Display selected image
        function showSlide(index) {

            slides[currentIndex].classList.remove("active");

            currentIndex = (index + slides.length) % slides.length;

            slides[currentIndex].classList.add("active");

            if (currentCounter) {
                currentCounter.textContent = currentIndex + 1;
            }
        }

        // Next image
        function nextSlide() {
            showSlide(currentIndex + 1);
        }

        // Previous image
        function prevSlide() {
            showSlide(currentIndex - 1);
        }

        // Start automatic slideshow
        function startAutoplay() {
            clearInterval(autoplay);
            autoplay = setInterval(nextSlide, interval);
        }

        // Stop automatic slideshow
        function stopAutoplay() {
            clearInterval(autoplay);
        }

        // Arrow navigation
        nextButton.addEventListener("click", function () {
            nextSlide();
            startAutoplay();
        });

        prevButton.addEventListener("click", function () {
            prevSlide();
            startAutoplay();
        });

        // Pause when hovering
        slideshow.addEventListener("mouseenter", stopAutoplay);

        // Resume when leaving
        slideshow.addEventListener("mouseleave", startAutoplay);

        // Pause when browser tab is hidden
        document.addEventListener("visibilitychange", function () {
            if (document.hidden) {
                stopAutoplay();
            } else if (!slideshow.matches(":hover")) {
                startAutoplay();
            }
        });

        // Keyboard navigation
        slideshow.addEventListener("keydown", function (event) {
            if (event.key === "ArrowRight") {
                event.preventDefault();
                nextSlide();
                startAutoplay();
            }

            if (event.key === "ArrowLeft") {
                event.preventDefault();
                prevSlide();
                startAutoplay();
            }
        });

        // Initialise slideshow
        slides.forEach(function (slide, index) {
            slide.classList.toggle("active", index === 0);
        });

        startAutoplay();

    });

});
