// Checks if the user has chosen reduced motion in the settings of the device.
const reducedMotionSetting = window.matchMedia("(prefers-reduced-motion: reduce)");
const isMotionReduced = reducedMotionSetting.matches;

// Loads an animation from the animations folder and shows it in the chosen container.
function createAnimation(containerId, fileName, isLooped) {
    const container = document.getElementById(containerId);
    const filePath = "animations/" + fileName;

    // Keeps the picture in the center and fills the whole container with it.
    const fillContainer = { preserveAspectRatio: "xMidYMid slice" };

    // The animation stands still until another file plays it.
    return lottie.loadAnimation({
        container: container,
        path: filePath,
        loop: isLooped,
        autoplay: false,
        rendererSettings: fillContainer
    });
}