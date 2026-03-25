let pass = document.querySelector(".password-input");
let btn = document.querySelector(".btn-1");

btn.addEventListener("click", function () {
  if (pass.getAttribute("type") === "password") {
    pass.setAttribute("type", "text");
    btn.innerHTML = "Hide";
  } else {
    pass.setAttribute("type", "password");
    btn.innerHTML = "Show";
  }
});