const LENGTH_CHECK_TIME_LIMIT = 10000;
const LENGTH_RULES = {
    video: { maxSeconds: 60, error: "The video can be up to 1 minute long." },
    audio: { maxSeconds: 120, error: "The audio can be up to 2 minutes long." }
};

function getFileLength(file, contentType) {
    const player = document.createElement(contentType);
    player.preload = "metadata";

    return new Promise((resolve) => {
        const finishCheck = () => resolve(player.duration);

        player.addEventListener("loadedmetadata", finishCheck);
        player.addEventListener("error", finishCheck);
        setTimeout(finishCheck, LENGTH_CHECK_TIME_LIMIT);
        player.src = URL.createObjectURL(file);
    });
}

async function getLengthError(file, contentType) {
    const lengthRule = LENGTH_RULES[contentType];

    if (lengthRule === undefined) {
        return "";
    }

    const fileLength = await getFileLength(file, contentType);

    if (!Number.isFinite(fileLength)) {
        return "The length of the " + contentType + " can't be checked. Choose another file.";
    }

    if (Math.floor(fileLength) > lengthRule.maxSeconds) {
        return lengthRule.error;
    }

    return "";
}