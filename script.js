const container = document.querySelector(".container");
const slider = document.querySelector(".slider");

slider.addEventListener("input", (event) => {
  container.style.setProperty("--position", `${event.target.value}%`);
});
