const slider = document.getElementById("target-size");
const value = document.getElementById("target-value");

slider.addEventListener("input", () => {

    value.textContent = slider.value + " MB";

});