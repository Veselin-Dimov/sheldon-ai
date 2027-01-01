// Shows the robot on the login and sign up pages.
const robotAnimation = createAnimation("robotAnimationContainer", "robot.json", false);

// The robot raises its hand from frame 0 to 94 and lowers it from frame 94 to 0.
const forwardFrames = [0, 94];
const backwardFrames = [94, 0];

let isMovingForward = false;

// Changes the direction each time, so the movement has no sudden jump.
function moveRobot() {
    isMovingForward = !isMovingForward;

    // The value true starts the new frames immediately.
    if (isMovingForward) {
        robotAnimation.playSegments(forwardFrames, true);
    } else {
        robotAnimation.playSegments(backwardFrames, true);
    }
}

// Starts the robot when it is loaded and moves it again after each finished movement.
if (!isMotionReduced) {
    robotAnimation.addEventListener("DOMLoaded", moveRobot);
    robotAnimation.addEventListener("complete", moveRobot);
}