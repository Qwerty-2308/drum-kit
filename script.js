const drums = document.querySelectorAll(".drum");

drums.forEach((button) => {
  button.addEventListener("click", function () {
    const key = this.innerHTML.trim().toLowerCase();
    triggerPad(key);
  });
});

document.addEventListener("keydown", (event) => {
  triggerPad(event.key.toLowerCase());
});

function triggerPad(key) {
  makeSound(key);
  buttonAnimation(key);
}

function makeSound(key) {
  let audio;
  switch (key) {
    case "w":
      audio = new Audio("./sounds/tom-1.mp3");
      break;
    case "a":
      audio = new Audio("./sounds/tom-2.mp3");
      break;
    case "s":
      audio = new Audio("./sounds/tom-3.mp3");
      break;
    case "d":
      audio = new Audio("./sounds/tom-4.mp3");
      break;
    case "j":
      audio = new Audio("./sounds/snare.mp3");
      break;
    case "k":
      audio = new Audio("./sounds/crash.mp3");
      break;
    case "l":
      audio = new Audio("./sounds/kick-bass.mp3");
      break;
    default:
      return;
  }
  audio.currentTime = 0;
  audio.play();
}

function buttonAnimation(key) {
  const activeButton = document.querySelector("." + key);
  if (!activeButton) return;

  activeButton.classList.add("playing", "press-glow");
  document.body.classList.add("soul-flash");

  setTimeout(() => activeButton.classList.remove("playing"), 180);
  setTimeout(() => {
    activeButton.classList.remove("press-glow");
    document.body.classList.remove("soul-flash");
  }, 450);

  const line = soulLines[key];
  if (line) {
    const title = document.getElementById("title");
    if (!title) return;
    const original = titleAnimation.originalText ?? title.textContent;
    titleAnimation.originalText = original;
    title.textContent = line;
    clearTimeout(titleAnimation.timer);
    titleAnimation.timer = setTimeout(() => {
      title.textContent = titleAnimation.originalText;
    }, 1000);
  }
}

const titleAnimation = {
  timer: null,
  originalText: null
};