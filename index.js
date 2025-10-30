// Select all drum buttons
var drumButtons = document.querySelectorAll(".drum");

// Add click event to each button
for (var i = 0; i < drumButtons.length; i++) {
  drumButtons[i].addEventListener("click", function () {
    var buttonInner = this.innerHTML.toLowerCase(); // make sure it's lowercase
    playSound(buttonInner);
    buttonAnimation(buttonInner);
  });
}

// Add keyboard event listener once
document.addEventListener("keydown", function (event) {
  var keyPressed = event.key.toLowerCase(); // convert to lowercase
  playSound(keyPressed);
  buttonAnimation(keyPressed);
});

// Main function to play sounds
function playSound(key) {
  var sound;

  switch (key) {
    case "w":
      sound = new Audio("./sounds/tom-4.mp3");
      break;
    case "a":
      sound = new Audio("./sounds/tom-3.mp3");
      break;
    case "s":
      sound = new Audio("./sounds/tom-2.mp3");
      break;
    case "d":
      sound = new Audio("./sounds/tom-1.mp3");
      break;
    case "j":
      sound = new Audio("./sounds/snare.mp3");
      break;
    case "k":
      sound = new Audio("./sounds/kick-bass.mp3");
      break;
    case "l":
      sound = new Audio("./sounds/crash.mp3");
      break;
    default:
      console.log("No sound for this button");
  }

  if (sound) {
    sound.play();
  }
}

// Add button animation for visual feedback
function buttonAnimation(currentKey) {
  var activeButton = document.querySelector("." + currentKey);

  if (activeButton) {
    activeButton.classList.add("pressed");

    setTimeout(function () {
      activeButton.classList.remove("pressed");
    }, 100);
  }
}
