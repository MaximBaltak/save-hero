import { canvas, ctx } from "../elements/elementsDom.js";

export default class Wolf {
  constructor(x, y, width, height, direction, image) {
    this.x = x;
    this.y = y - 50;
    this.width = width;
    this.height = height;
    this.direction = direction; // 1 для правая, -1 для левая
    this.speed = 1;
    this.isMoving = true;
    this.image = image
  }

  update() {
    this.x += this.speed * this.direction;
    // Ограничение движения врага
    if (this.x <= 0 || this.x + this.width >= canvas.width) {
      this.direction *= -1;
    }
  }

  draw() {
    ctx.save(); // Сохраняем состояние контекста

  // Перемещаем начало координат к позиции волка
  ctx.translate(this.x, this.y);

  // Отзеркаливание при движении влево
  if (this.direction < 0) {
    // Масштабируем ось X на -1 (зеркальный поворот)
    ctx.scale(-1, 1);
    // Смещаем изображение влево на ширину, чтобы оно не вышло за пределы
    ctx.drawImage(this.image, -this.width, 0, this.width, this.height);
  } else {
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