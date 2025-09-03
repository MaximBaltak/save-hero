import { canvas, ctx } from "../elements/elementsDom.js";
import { playerJump, pleyerGo, pleyerStand } from "../elements/elementsStatic.js";

export default class Player {
  constructor(jumpPower = -10) {
    this.width = 60;
    this.height = 100;
    this.x = 50;
    this.y = canvas.height - this.height - 100;
    this.vx = 0;
    this.vy = 0;
    this.gravity = 0.3;
    this.jumpPower = jumpPower;
    this.onGround = false;
    this.isMoving = false; // Движение влево/вправо
    this.direction = 1;     // 1 — право, -1 — лево
  }

  update(keys) {
    // Горизонтальное движение
    if (keys["ArrowLeft"]) {
      this.vx = -4;
      this.isMoving = true;
      this.direction = -1; // Лево
    } else if (keys["ArrowRight"]) {
      this.vx = 4;
      this.isMoving = true;
      this.direction = 1; // Право
    } else {
      this.vx = 0;
      this.isMoving = false;
    }

    // Прыжок
    if (keys["ArrowUp"] && this.onGround) {
      this.vy = this.jumpPower;
      this.onGround = false;
    }

    // Применение гравитации
    this.vy += this.gravity;
    this.y += this.vy;
    this.x += this.vx;

    // Проверка столкновений с землей
    if (this.y + this.height >= canvas.height - 100) {
      this.y = canvas.height - this.height - 100;
      this.vy = 0;
      this.onGround = true;
    }
  }

  draw() {
    ctx.save(); // Сохраняем состояние контекста

    // Перемещаем начало координат
    ctx.translate(this.x, this.y);

    // Отзеркаливание при движении влево
    if (this.direction === -1) {
      ctx.scale(-1, 1); // Зеркальный поворот по X
    }

    // Отрисовка изображения
    if (!this.onGround) {
      ctx.drawImage(playerJump, 0, 0, this.width, this.height);
    } else if (this.isMoving) {
      ctx.drawImage(pleyerGo, 0, 0, this.width, this.height);
    } else {
      ctx.drawImage(pleyerStand, 0, 0, this.width, this.height);
    }

    ctx.restore(); // Восстанавливаем исходное состояние
  }
}