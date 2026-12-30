document.addEventListener("DOMContentLoaded", function () {

    const players = document.querySelectorAll(".custom-video-player");

    players.forEach(function (player) {
        const video = player.querySelector("video");

        if (!video) return;

        // Set default playback speed to 2x
        video.playbackRate = 2.0;

        // Autoplay video (if not muted, browser may require user interaction first)
        function tryAutoplay() {
            const playPromise = video.play();
            if (playPromise !== undefined) {
                playPromise.catch(function () {
                    console.log("Autoplay prevented, waiting for user interaction...");
                });
            }
        }

        // Try autoplay on page load
        tryAutoplay();

        // Re-try autoplay after user has interacted with the page (browser policy)
        document.addEventListener('click', function() {
            if (video.paused && video.readyState >= 1) {
                const playPromise = video.play();
                if (playPromise !== undefined) {
                    playPromise.catch(function() {});
                }
            }
        });

        // Update duration when ready
        video.addEventListener('loadedmetadata', function () {
            console.log("Video loaded: " + video.duration.toFixed(2) + " seconds");
        });

        // Log when playing/pausing
        video.addEventListener('play', function() {
            console.log("Playing at 2x speed");
        });

        video.addEventListener('pause', function() {
            console.log("Paused");
        });

    });

});