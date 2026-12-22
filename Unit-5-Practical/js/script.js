document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("helloButton").addEventListener("click", function () {
  document.getElementById("helloMessage").textContent = "Thanks for visiting my portfolio!";
});