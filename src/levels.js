export const LevelsScript = () => {
       // Количество уровней
    const totalLevels = 5;
    // Последний открытый уровень (для примера)
    const unlockedLevels = 3; 

    const container = document.getElementById("levelsContainer");

    for (let i = 1; i <= totalLevels; i++) {
      const level = document.createElement("div");
      level.classList.add("level");
      level.textContent = i;

      if (i <= unlockedLevels) {
        level.classList.add("active");
        level.title = `Играть уровень ${i}`;
        level.onclick = () => startLevel(i);
      } else {
        level.classList.add("locked");
        level.title = "Уровень заблокирован";
      }

      container.appendChild(level);
    }

    function startLevel(levelNum) {
      alert(`Запуск уровня ${levelNum}!`);
      // Здесь можно перейти к уровню
      // window.location.href = `level${levelNum}.html`;
    }

    function goBack() {
      // Возврат на главное меню
      window.location.href = "index.html";
    }
}