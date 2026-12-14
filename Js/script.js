import Game from "./game.js";
import Projectile from "./projectile.js";

window.onload = function () {
  const startButton = document.getElementById("start-game");
  const nextButton = document.getElementById("next-button");
  const restartButton = document.getElementById("restart-button");
  const player1 = document.getElementById("player1");
  const player2 = document.getElementById("player2");
  const gameIntro = document.getElementById("game-intro");
  const gameText = document.getElementById("game-text")
  const gameContainer = document.getElementById("game-container")
  //Create an audio element for the game-intro
  const audioButton = document.getElementById("audio-symbol");
  let myGame;

  const introSound = new Audio("assets/Sounds/mixkit-1980-290.mp3");
  introSound.volume = 0.8;
  introSound.loop = true;
  introSound.play();
  audioButton.classList.add("volume-on"); // Add the "volume on" class

  const selectPlayer = new Audio("assets/Sequence_02.ogg");
  selectPlayer.volume = 0.8;
  const startGameButton = new Audio("assets/Click_Mid-High.wav");
  startGameButton.volume = 0.8;

  const fireProjectile = new Audio(
    "assets/Laser-weapon 6 - Sound effects Pack 2.mp3",
  );
  fireProjectile.volume = 0.1;

  const secretSound = new Audio("assets/Coins 6 - Sound effects Pack 2.mp3");
  secretSound.volume = 0.6;

  audioButton.addEventListener("click", function () {
    if (introSound.paused) {
      introSound.play();
      audioButton.classList.remove("volume-off");
      audioButton.classList.add("volume-on"); // Add the "volume on" class
    } else {
      introSound.pause();
      audioButton.classList.remove("volume-on");
      audioButton.classList.add("volume-off"); // Add the "volume off" class
    }
  });

  nextButton.addEventListener("click", function () {
    // introSound.pause();
    // introSound.currentTime = 0;
    gameIntro.style.display = "none"
    gameText.style.display = "flex"
  });

  startButton.addEventListener("click", function () {
    introSound.pause();
    introSound.currentTime = 0;
    startGameButton.play();
    startGame();
  });

  restartButton.addEventListener("click", function () {
    window.location.reload();
  });

  document.addEventListener("keydown", (event) => {
    console.log("a key was pressed", event.code);
    //check for which button was pressed
    if (event.altKey && event.code === "KeyC") {
      myGame.score += 100;
      myGame.scoreElement.innerText = myGame.score;
      secretSound.play();
      myGame.player.element.src =
        "assets/Ships/Main Ship - Base - Full health.png";
      // return changeChar()
    }
    if (event.code === "ArrowRight" || event.code === "KeyD") {
      myGame.player.directionX = 4;
    }
    if (event.code === "ArrowLeft" || event.code === "KeyA") {
      myGame.player.directionX = -4;
    }
    if (event.code === "ArrowUp" || event.code === "KeyW") {
      myGame.player.directionY = -4;
    }
    if (event.code === "ArrowDown" || event.code === "KeyS") {
      myGame.player.directionY = 4;
    }
    if (event.code === "Space") {
      fireProjectile.play();
      console.log("firing projectile");
      const projectileLeft = myGame.player.left + 105;
      const projectileTop = myGame.player.top;
      if (myGame.canFire) {
        myGame.projectiles.push(new Projectile(projectileLeft, projectileTop));

        myGame.canFire = false;
        setTimeout(() => {
          myGame.canFire = true;
          // Reset canFire after cooldown
        }, myGame.fireCoolDown);
      }
    }
  });

  //when you release a key, stop the player from moving
  document.addEventListener("keyup", () => {
    myGame.player.directionX = 0;
    myGame.player.directionY = 0;
  });

  player1.addEventListener("click", function () {
    player1.classList.toggle("selected");
    player2.classList.remove("selected");
    selectPlayer.play();
  });

  player2.addEventListener("click", function () {
    player2.classList.toggle("selected");
    player1.classList.remove("selected");
    selectPlayer.play();
  });

  function startGame() {
    let playerImage;
    let rotateImage1 = false;
    let rotateImage2 = false;
    let backgroundImage
    gameText.style.display = "none"
 
    
    console.log("start game");
    if (player1.classList.contains("selected")) {
      playerImage = "assets/Pixel_Vehicles_Sprites_v1.0/PNG/32x32/sea/submarine_yellow.png";
      rotateImage1 = true;
      backgroundImage = "assets/Oceanbkg/Midground/Ocean2.png";
    } else if (player2.classList.contains("selected")) {
      playerImage = "assets/Pixel_Vehicles_Sprites_v1.0/PNG/32x32/air/blimp.png";
      rotateImage2 = true;
      backgroundImage = "assets/Backgrounds/Clouds/Clouds2/4.png"
    } else {
      playerImage = "assets/Pixel_Vehicles_Sprites_v1.0/PNG/32x32/sea/submarine_yellow.png";
      backgroundImage = "assets/Oceanbkg/Midground/Ocean0.png";
      rotateImage1 = true;
    }
    myGame = new Game(playerImage);

    gameContainer.style.backgroundImage = `url("${backgroundImage}")`;

    if (rotateImage1){
      myGame.player.element.style.transform = "rotateY(180deg)";
    }

    if (rotateImage2) {
      myGame.player.element.style.transform = "rotate(360deg)";
    }
    myGame.start(); // added
  }
};
