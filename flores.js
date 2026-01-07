onload = () => {
  document.body.classList.remove("container");

  const flowers = document.querySelectorAll(".flower");

  flowers.forEach(flower => {
    for (let i = 0; i < 30; i++) {
      const ember = document.createElement("div");
      ember.className = "ember";
      ember.style.left = Math.random() * 100 + "%";
      ember.style.bottom = "-10px";
      ember.style.animationDuration = 2 + Math.random() * 3 + "s";
      ember.style.animationDelay = Math.random() * 2 + "s";
      flower.appendChild(ember);
    }
  });
};
