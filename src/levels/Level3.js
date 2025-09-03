import { actionsOver, actionsWin, canvas, ctx, total } from "../elements/elementsDom.js";
import { bad, dragon, killMusic, level2Music, level3Music, manyMusic, platformLevel2, platformLevel3, spider, wolf } from "../../src/elements/elementsStatic.js";
import Coin from "../model/Coin.js";
import Dragon from "../model/Dragon.js";
import Platform from "../model/Platform.js";
import Player from "../model/Player.js";
import Wolf from "../model/Wolf.js";
import { gameState } from "../store/gameState.js";

export default class Level3 {
    player = [];
    wolfs = [];
    dragon = [];
    coins = [];
    platforms = [];
    animationFrame = null;
    createEntities = () => {
        this.player = new Player(-8);
        this.platforms = [
            new Platform(0, canvas.height - 100, canvas.width, 100,platformLevel3),
            new Platform(200, canvas.height - 200,canvas.width - 300,20,platformLevel3),
            new Platform(canvas.width - 100, canvas.height - 300,200,20,platformLevel3),
             new Platform(200, 900,canvas.width - 400,20,platformLevel3),
            new Platform(canvas.width - 100, canvas.height - 500,200,20,platformLevel3),
            new Platform(200, canvas.height - 600,canvas.width - 300,20,platformLevel3),
            new Platform(canvas.width - 100, canvas.height - 700,200,20,platformLevel3),
              new Platform(200, canvas.height - 800,canvas.width - 300,20,platformLevel3),
            new Platform(canvas.width - 100, canvas.height - 900,200,20,platformLevel3),
             new Platform(200, canvas.height - 1000,canvas.width - 300,20,platformLevel3),
            new Platform(canvas.width - 100, canvas.height - 1100,200,20,platformLevel3),
            new Platform(0, canvas.height - 1100,200,20,platformLevel3),
            new Platform(0, canvas.height - 900,200,20,platformLevel3),
            new Platform(0, canvas.height - 700,200,20,platformLevel3),
            new Platform(0, canvas.height - 500,200,20,platformLevel3),
            new Platform(0, canvas.height - 300,200,20,platformLevel3),
        ];
        this.dragon = [
            new Dragon(200, 100,80,30, 1,spider,this.platforms[0]),
            new Dragon(1000, 100,80,30, 3,spider,this.platforms[0]),
            new Dragon(300, 700,80,30, 2,spider,this.platforms[1]),
            new Dragon(canvas.width - 200, 800,80,30, 2,spider,this.platforms[3]),
            new Dragon(600, 800,80,30, 1,spider,this.platforms[1]),
            new Dragon(900, 800,80,30, 2,spider,this.platforms[3]),
            new Dragon(1000, 800,80,30, 2,spider,this.platforms[5]),
            new Dragon(300, 800,80,30, 2,spider,this.platforms[5]),
            new Dragon(900, 800,80,30, 3,spider,this.platforms[7]),
            new Dragon(500, 800,80,30, 1,spider,this.platforms[7]),
            new Dragon(1400, 800,80,30, 1,spider,this.platforms[7]),
            new Dragon(600, 800,80,30, 2,spider,this.platforms[7]),
        ]
        this.coins = [
            new Coin(canvas.width - 30, 700),
            new Coin(canvas.width - 30, 700),
            new Coin(canvas.width - 30, 700),
            new Coin(canvas.width - 30, 190),
            new Coin(canvas.width - 30, 300),
            new Coin(canvas.width - 30, 560),
            new Coin(canvas.width - 30, 700),
            new Coin(canvas.width - 30, 980),
            new Coin(100, 190),
            new Coin(100, 300),
            new Coin(100, 560),
            new Coin(100, 700),
            new Coin(100, 980),
            new Coin(1550, 1180),
            new Coin(2200, 1180),
            new Coin(550, 1180),
            new Coin(550, 180),
            new Coin(1550, 180),
            new Coin(2200, 180),
            new Coin(550, 380),
            new Coin(1550, 380),
            new Coin(2200, 380),
            new Coin(550, 580),
            new Coin(1550, 580),
            new Coin(2200, 580),
            new Coin(550, 780),
            new Coin(1550, 780),
            new Coin(2200, 780),
            new Coin(550, 980),
            new Coin(1550, 980),
            new Coin(2200, 980),

        ];
         this.wolfs = [
                    new Wolf(220, 270,100,50, 1,bad),
                    new Wolf(400, 590,100,50, 3,bad),
                    new Wolf(120, 790,100,50, 2,bad),
                    new Wolf(1020, 970,100,50, 2,bad),
                ];

    }
    playGame = () => {
        if (gameState.gameOver) return;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        // Рисуем платформы
        this.platforms.forEach((p) => p.draw());

        // Обновляем и рисуем игрока
        this.player.update(gameState.keys);
        this.player.draw();

        // Проверяем столкновения с платформами
        this.platforms.forEach((p) => {
        if (
        this.player.x < p.x + p.width &&
        this.player.x + this.player.width > p.x &&
        this.player.y + this.player.height > p.y &&
        this.player.y + this.player.height < p.y + p.height &&
        this.player.vy >= 0
        ) {
        this.player.y = p.y - this.player.height;
        this.player.vy = 0;
        this.player.onGround = true;
        }
        });

        // Проверяем сбор монет
        this.coins.forEach((coin) => {
        if (!coin.collected && coin.checkCollision(this.player)) {
        coin.collected = true;
        gameState.score++;
        total.textContent = `${gameState.score} из 28`;
        manyMusic.play();
        }
        coin.draw();
        });

        // Проверяем столкновения с врагами
        this.wolfs.forEach((wolf) => {
        wolf.update();
        wolf.draw();
        if (wolf.checkCollision(this.player)) {
        gameState.gameOver = true;
        level3Music.pause();
        killMusic.play();
        actionsOver.style.display = "flex";
        cancelAnimationFrame(this.animationFrame);
        }
        });
        //Наземный монстр
         this.dragon.forEach((d) => {
        d.update();
        d.draw();
        if (d.checkCollision(this.player)) {
        gameState.gameOver = true;
        level3Music.pause();
        killMusic.play();
        actionsOver.style.display = "flex";
        cancelAnimationFrame(this.animationFrame);
        }
        });

        // Проверяем победу
        if (gameState.score === this.coins.length) {
        level3Music.pause();
        gameState.gameOver = true;
         actionsWin.style.display = "flex";
        cancelAnimationFrame(this.animationFrame)
        }

        this.animationFrame = requestAnimationFrame(this.playGame);
    }
    restart = () => {
    if (gameState.gameOver) {
        gameState.keys = {}
        gameState.score = 0;
        gameState.gameOver = false;
        total.textContent = `${gameState.score} из 28`;
        this.createEntities()
        this.playGame()
    }
}
}
