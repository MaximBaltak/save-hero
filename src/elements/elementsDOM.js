const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const restartOver = document.getElementById("restart");
const restartWin = document.getElementById("restart-win");
const next = document.getElementById("next");
const actionsOver = document.querySelector(".button-container");
const actionsWin = document.querySelector(".button-container-next");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const changeBackground = (level) => {
    switch (level) {
        case 1: {
            canvas.style.background = "url(https://clipart-library.com/img/1778403.png) no-repeat center center fixed";
            canvas.style.backgroundSize = "cover";
            break;
        }
        case 2: {
            canvas.style.background = "url(https://image.winudf.com/v2/image/Y29tLldhbGRlbWFyVUEuYXBwMDE2NF9zY3JlZW5zaG90c182Xzk4OWVjNDY/screen-6.jpg?fakeurl=1&type=.jpg) no-repeat center center fixed";
            canvas.style.backgroundSize = "cover";
            break;
        }
        case 3: {
            canvas.style.background = "url(../../src/img/level3.jpg) no-repeat center center fixed";
            canvas.style.backgroundSize = "cover";
            break;
        }
        default: {
            break;
        }
    }
}
const total = document.getElementById("scope");

export {
    canvas,
    ctx,
    total,
    changeBackground,
    restartOver,
    restartWin,
    next,
    actionsOver,
    actionsWin,
}
