const btn = document.getElementById("btn");

function randomColor() {
  const hex = Math.floor(Math.random() * 0xffffff)
    .toString(16)
    .padStart(6, "0");
  return `#${hex}`;
}

btn.addEventListener("click", () => {
  document.body.style.backgroundColor = randomColor();
});
