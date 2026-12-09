// Replace these before publishing. Keep the URLs public and useful to visitors.
const PORTFOLIO_URL = "https://akshayyellaram.github.io/portfolio-akshu/";
const GITHUB_URL = "https://github.com/AkshayYellaram";
const ANSWER = "BRIDGE";

const form = document.querySelector("#unlock-form");
const input = document.querySelector("#answer");
const message = document.querySelector("#form-message");
const reveal = document.querySelector("#reveal");

document.querySelector("#portfolio-link").href = PORTFOLIO_URL;
document.querySelector("#github-link").href = GITHUB_URL;

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (input.value.trim().toUpperCase() === ANSWER) {
    message.textContent = "";
    reveal.hidden = false;
    input.setAttribute("aria-invalid", "false");
    reveal.scrollIntoView({ behavior: "smooth", block: "nearest" });
  } else {
    reveal.hidden = true;
    input.setAttribute("aria-invalid", "true");
    message.textContent = "That signal doesn’t match. Check the ROT-3 clue and try again.";
    input.focus();
  }
});
