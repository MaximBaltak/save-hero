import { ctx } from "../elements/elementsDom.js";

export default class Coin {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.radius = 10;
    this.collected = false;
  }

  draw() {
    if (!this.collected) {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = "yellow";
      ctx.fill();
    }
  }

  checkCollision(player) {
    const dx = this.x - player.x - player.width / 2;
    const dy = this.y - player.y - player.height / 2;
    return Math.sqrt(dx * dx + dy * dy) < this.radius + player.width / 2;
  }
}