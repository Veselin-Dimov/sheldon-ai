// Shows the person with the laptop on the start screen. The animation repeats without stopping.
const personAnimation = createAnimation("personAnimationContainer", "person.json", true);

// With reduced motion, only the first frame is shown.
if (!isMotionReduced) {
    personAnimation.play();
}