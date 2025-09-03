import { actionsOver, actionsWin, changeBackground, next, restartOver, restartWin, total } from "./elements/elementsDom.js";
import { gameMusic, killMusic, level2Music, level3Music} from "./elements/elementsStatic.js";
import Level1 from "./levels/Level1.js";
import Level2 from "./levels/Level2.js";
import Level3 from "./levels/Level3.js";
import { gameState } from "./store/gameState.js";

const level1 = new Level1();
const level2 = new Level2();
const level3 = new Level3();
document.addEventListener("keydown", (e) => {
  gameState.keys[e.key] = true;
    switch (gameState.level) {
      case 1:
        if(gameMusic.paused){
          gameMusic.loop = true
          gameMusic.play();
        }
        break;
      case 2:
        level2Music.loop = true
        level2Music.play();
        break;
      case 2:
      level3Music.loop = true
      level3Music.play();
      break;
    }

});
document.addEventListener("keyup", (e) => {
  gameState.keys[e.key] = false;
    switch (gameState.level) {
      case 1:
        gameMusic.loop = true
        gameMusic.play();
        break;
      case 2:
        level2Music.loop = true
        level2Music.play();
        break;
      case 3:
      level3Music.loop = true
      level3Music.play();
      break;
    }
});

restartOver.addEventListener("click", () => {
  level2Music.pause();
  level3Music.pause();
  gameMusic.pause();
  actionsOver.style.display = "none";
  switch (gameState.level) {
    case 1:
      level1.restart()
      break;
    case 2:
      level2.restart()
      break;
    case 3:
    level3.restart()
    break;
  }
})
restartWin.addEventListener("click", () => {
  level2Music.pause();
  level3Music.pause();
  gameMusic.pause();
  actionsWin.style.display = "none";
  switch (gameState.level) {
    case 1:
      level1.restart()
      break;
    case 2:
      level2.restart()
      break;
    case 3:
    level3.restart()
    break;
  }
})

next.addEventListener("click", () => {
  actionsWin.style.display = "none";
  gameState.level++
  gameState.score = 0;
  gameState.keys = {}
  gameState.gameOver = false;
  level2Music.pause();
  gameMusic.pause();
  level3Music.pause();
  updateLevel()
})

function updateLevel() {
  changeBackground(gameState.level)
  switch (gameState.level) {
    case 1:
      level1.createEntities()
      level1.playGame()
      total.textContent = `${gameState.score} из 20`
      break;
    case 2:
      level2.createEntities()
      level2.playGame()
      total.textContent = `${gameState.score} из 21`
      break;
    case 3:
      level3.createEntities()
      level3.playGame()
      total.textContent = `${gameState.score} из 21`
      break;

  }
}
updateLevel()


