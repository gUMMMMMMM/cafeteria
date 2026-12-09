document.addEventListener("DOMContentLoaded", () => {
  const badges = document.querySelectorAll(".cart-count");
  let count = badges.length ? parseInt(badges[0].textContent, 10) || 0 : 0;

  const addButtons = document.querySelectorAll(".dish-card .btn-secondary");

  addButtons.forEach((button) => {
    button.addEventListener("click", () => {
      count += 1;

      badges.forEach((badge) => {
        badge.textContent = count;
      });

      const originalText = button.textContent;
      button.textContent = "✓ Agregado";
      setTimeout(() => {
        button.textContent = originalText;
      }, 700);
    });
  });
});
