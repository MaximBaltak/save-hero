import { canvas, ctx } from "../elements/elementsDom.js";

export default class Dragon {
  constructor(x, y, width, height, direction, image, platform) {
    this.x = x;
    this.y = y - 50;
    this.width = width;
    this.height = height;
    this.direction = direction; // 1 для правая, -1 для левая
    this.speed = 1;
    this.isMoving = true;
    this.image = image
    this.platform = platform
  }

  update() {
    this.x += this.speed * this.direction;

    // Ограничение по краям платформы
    if (this.x <= this.platform.x + 90) {
      this.direction = 1; // разворот вправо
    } else if (this.x + this.width >= this.platform.x + this.platform.width + 60) {
      this.direction = -1; // разворот влево
    }

    // Обновляем y, чтобы враг "сидел" на платформе
    this.y = this.platform.y - this.height;
  }

  draw() {
    ctx.save(); // Сохраняем состояние контекста

  // Перемещаем начало координат к позиции волка
  ctx.translate(this.x, this.y);

  // Отзеркаливание при движении влево
  if (this.direction < 0) {
    // Масштабируем ось X на -1 (зеркальный поворот)
    // Смещаем изображение влево на ширину, чтобы оно не вышло за пределы
    ctx.drawImage(this.image, -this.width, 0, this.width, this.height);
  } else {
      ctx.scale(-1, 1);
    // Обычное отрисовывание
    ctx.drawImage(this.image, 0, 0, this.width, this.height);
  }

  ctx.restore();
  }

  checkCollision(player) {
    return (
      player.x < this.x + this.width &&
      player.x + player.width > this.x &&
      player.y < this.y + this.height &&
      player.y + player.height > this.y
    );
  }
}