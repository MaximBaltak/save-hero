import { actionsOver, actionsWin, canvas, ctx, total } from "../elements/elementsDom.js";
import { dragon, killMusic, level2Music, manyMusic, platformLevel2, wolf } from "../elements/elementsStatic.js";
import Coin from "../model/Coin.js";
import Dragon from "../model/Dragon.js";
import Platform from "../model/Platform.js";
import Player from "../model/Player.js";
import Wolf from "../model/Wolf.js";
import { gameState } from "../store/gameState.js";

export default class Level2 {
    player = [];
    wolfs = [];
    dragon = [];
    coins = [];
    platforms = [];
    animationFrame = null;
    createEntities = () => {
        this.player = new Player();
        this.platforms = [
            new Platform(0, canvas.height - 100, canvas.width, 100,platformLevel2),
            new Platform(300, 1200,150,20,platformLevel2),
            new Platform(200, 1100,150,20,platformLevel2),
            new Platform(400, 1000,150,20,platformLevel2),
            new Platform(200, 900,150,20,platformLevel2),
            new Platform(300, 800,150,20,platformLevel2),
            new Platform(400, 700,150,20,platformLevel2),
            new Platform(700, 700,600,20,platformLevel2),
            new Platform(200, 600,150,20,platformLevel2),
            new Platform(0, 500,150,20,platformLevel2),
            new Platform(200, 400, 150, 20,platformLevel2),
            new Platform(400, 300, 150, 20,platformLevel2),
            new Platform(600, 200, 150, 20,platformLevel2),
            new Platform(800, 100, 150, 20,platformLevel2),
            new Platform(1000, 200, 150, 20,platformLevel2),
            new Platform(1200, 300, 150, 20,platformLevel2),
            new Platform(1400, 300, 150, 20,platformLevel2),
            new Platform(1600, 400, 150, 20,platformLevel2),
            new Platform(1800, 500, 150, 20,platformLevel2),
            new Platform(1600, 600, 150, 20,platformLevel2),
            new Platform(1400, 700, 150, 20,platformLevel2),
            new Platform(1200, 800, 150, 20,platformLevel2),
            new Platform(1100, 900, 150, 20,platformLevel2),
            new Platform(1200, 1000, 150, 20,platformLevel2),
            new Platform(1300, 1100, 150, 20,platformLevel2),
            new Platform(1400, 1200, 150, 20,platformLevel2),
        ];
        this.dragon = [
            new Dragon(700, 700,80,50, 1,dragon,this.platforms[7])
        ]
        this.coins = [
            new Coin(450, 680),
            new Coin(850, 680),
            new Coin(950, 580),
            new Coin(1050, 680),
            new Coin(1100, 580),
            new Coin(1150, 680),
            new Coin(250, 580),
            new Coin(50, 480),
            new Coin(250, 380),
            new Coin(450, 280),
            new Coin(650, 180),
            new Coin(850, 80),
            new Coin(1050, 180),
            new Coin(1250, 280),
            new Coin(1450, 280),
            new Coin(1650, 380),
            new Coin(1850, 480),
            new Coin(1650, 580),
            new Coin(1450, 680),
            new Coin(1250, 780),
            new Coin(1150, 880),
            new Coin(650, 180),
            new Coin(650, 180),
        ];
        this.wolfs = [
            new Wolf(220, 370,100,50, 2,wolf),
            new Wolf(420, 270,100,50, 4,wolf),
            new Wolf(620, 170,100,50, 4,wolf),
            new Wolf(1020, 870,100,50, 5,wolf),
            new Wolf(620, 970,100,50, 2,wolf),
            new Wolf(220, 970,100,50, 3,wolf),
            new Wolf(820, 1070,100,50, 2,wolf),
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
        total.textContent = `${gameState.score} из 21`;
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
        level2Music.pause();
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
        level2Music.pause();
        killMusic.play();
        actionsOver.style.display = "flex";
        cancelAnimationFrame(this.animationFrame);
        }
        });

        // Проверяем победу
        if (gameState.score === this.coins.length) {
        level2Music.pause();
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
        total.textContent = `${gameState.score} из 21`;
        this.createEntities()
        this.playGame()
    }
}
}
