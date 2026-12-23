// 1. Mobile menu
const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");

menuBtn.addEventListener("click", function () {
  menu.classList.toggle("show");
});

// Link par click karne ke baad menu band ho jaye
document.querySelectorAll("#menu a").forEach(function (link) {
  link.addEventListener("click", function () {
    menu.classList.remove("show");
  });
});

// 2. Dark mode
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  themeBtn.textContent = isDark ? "Light Mode" : "Dark Mode";
});

// 3. Quiz
const result = document.getElementById("result");

document.querySelectorAll(".option").forEach(function (button) {
  button.addEventListener("click", function () {
    if (button.dataset.correct === "true") {
      result.textContent = "Correct! Well done.";
      result.style.color = "green";
    } else {
      result.textContent = "Wrong answer. Try again.";
      result.style.color = "red";
    }
  });
});
