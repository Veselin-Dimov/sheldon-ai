// Shows the envelope in the "Check your email" window.
const emailAnimation = createAnimation("emailAnimationContainer", "email.json", false);

// The envelope is closed at frame 0 and open at frame 60.
const firstEmailFrame = 0;
const lastEmailFrame = 60;

// Called in signup.js after the window is opened.
function playEmailAnimation() {
    if (isMotionReduced) {
        // Shows the open envelope without movement. The value true means a frame number, not a time.
        emailAnimation.goToAndStop(lastEmailFrame, true);
    } else {
        // Opens the envelope once and stops at the last frame.
        emailAnimation.playSegments([firstEmailFrame, lastEmailFrame], true);
    }
}