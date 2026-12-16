import Player from "./player.js";
// Add Bird and Fish back to the import below when you want to use them in the game
import { Cardboard, Satellite, Bottle} from "./obstacles.js";
// import Projectile from "./projectile.js";
import { didCollide } from "./utils.js/collision.js";

class Game {
  constructor(playerImage) {
    // variables
    this.startScreen = document.getElementById("game-intro");
    this.gameText = document.getElementById("game-text");
    this.gameContainer = document.getElementById("game-container");
    this.gameScreen = document.getElementById("game-screen");
    this.endScreen = document.getElementById("game-end");
    this.scoreElement = document.getElementById("Score");
    this.livesElement = document.getElementById("lives");
    this.gameTip = document.getElementById("game-tip")
    this.player = new Player(250, 0, playerImage);
    this.height = 100;
    this.width = 100;
    this.obstacle = [];
    this.projectiles = [];
    //Game logic
    this.score = 0;
    this.lives = 3;
    this.isGameOver = false;
    this.isGameWon = false;
    this.canFire = true;
    this.keysPressed = new Set();
    this.fireCoolDown = 400;
    this.gameIntervalID = null;
    this.gameLoopFrequency = Math.round(1000 / 60);
    this.frames = 0;
    //Game sounds
    this.explosion = new Audio("assets/Sounds/Explosion_6.wav");
    this.explosion.volume = 0.2;
    this.themeMusic = new Audio("assets/Sounds/retro_metal.ogg");
    this.themeMusic.volume = 0.4;
    this.themeMusic.loop = true;
    this.hitSound = new Audio("assets/Hit 2 - Sound effects Pack 2.mp3");
    this.hitSound.volume = 0.8;
    this.pointSound = new Audio("assets/Bleep_03.ogg");
    this.pointSound.volume = 0.6;
  }

  start() {
    /*Sets the  height and the width of the game screen */
    this.gameContainer.style.height = `${this.height}%`;
    this.gameContainer.style.width = `${this.width}%`;
    // Hide the start screen
    this.startScreen.style.display = "none";
    this.gameText.style.display = "none";
    // Show the game screen
    this.gameContainer.style.display = "flex";

    // Runs the gameLoop on a frequency of 60 times per second. Also stores the ID of the interval.
    this.gameIntervalId = setInterval(() => {
      this.gameLoop();
    }, this.gameLoopFrequency);
    this.themeMusic.play();
  }

  gameLoop() {
    this.frames++;
    this.update();

    if (this.frames === 5400) {
      this.isGameWon = true;
    }

    if (this.isGameWon === true) {
      clearInterval(this.gameIntervalId);
      this.gameWon();
    }
    if (this.isGameOver === true) {
      clearInterval(this.gameIntervalId);
      this.gameOver();
    }
    // One Set of obsctacles
    if (this.frames % 80 === 0) {
      this.obstacle.push(new Cardboard(this.gameScreen));
    }
    // Another Set of obstacles
    // if (this.frames % 140 === 0) {
    //   this.obstacle.push(new Obstacles(this.gameScreen));
    // }

    if(this.frames % 140 === 0) {
      this.obstacle.push(new Bottle(this.gameScreen));
    }

    if (this.frames % 200 === 0) {
      this.obstacle.push(new Satellite(this.gameScreen));
    }

    // Uncomment to add birds to the game
    // if (this.frames % 280 === 0) {
    //   this.obstacle.push(new Bird(this.gameScreen));
    // }

    //Uncomment to add Fish to the game
    // if (this.frames % 360 === 0) {
    //   this.obstacle.push(new Fish(this.gameScreen));
    // }
  }

  update() {
    this.handlePlayerMovement();
    //this calls the move method from the Player class
    this.player.move();
    // this.enemy.move();
    for (let i = this.obstacle.length - 1; i >= 0; i--) {
      const obstacle = this.obstacle[i];
      // console.log("Here is the", obstacle);
      obstacle.move();
      // console.log("Obstacle left:", obstacle.left);
      this.handlePlayerCollision(obstacle, i);
      this.checkObstacleBoundary(obstacle, i);
      // oneObstacle.spin();
    }

    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const projectile = this.projectiles[i];
      projectile.move();
      this.checkProjectileBoundary(projectile, i);
      for (let x = this.obstacle.length - 1; x >= 0; x--) {
        const obstacle = this.obstacle[x];
        this.handleProjectileCollision(projectile, i, obstacle, x);
      }
    }
  }

  removeObstacle(oneObstacle, index) {
    console.log("Removing obstacle at index:", index);
    this.obstacle.splice(index, 1);
    oneObstacle.element.remove();
    console.log("Remaining obstacles:", this.obstacle.length);
  }

  checkObstacleBoundary(oneObstacle, index) {
    if (oneObstacle.left < -50) {
      this.removeObstacle(oneObstacle, index);
    }
  }

  removeProjectile(oneProjectile, index) {
    console.log("Projectile removed due to boundary condition");
    this.projectiles.splice(index, 1);
    oneProjectile.element.remove();
    console.log("Remaining projectiles:", this.projectiles.length);
  }

  checkProjectileBoundary(oneProjectile, index) {
    if (oneProjectile.left > 1500) {
      this.removeProjectile(oneProjectile, index);
    }
  }

  updateLives() {
    //play the hit sound
    this.hitSound.play();
    //subtract a life
    this.lives--;
    this.player.element.classList.add("got-hit");
    setTimeout(() => {
      this.player.element.classList.remove("got-hit");
    }, 1000);
    //update the lives DOM to the new value
    this.livesElement.innerText = this.lives;
  }

  handlePlayerMovement() {
  const keys = this.keysPressed;

  // Calculate horizontal movement
    if (keys.has("ArrowLeft") || keys.has("KeyA")) {
      this.player.directionX = -4;
    } else if (keys.has("ArrowRight") || keys.has("KeyD")) {
      this.player.directionX = 4;
    } else {
      this.player.directionX = 0;
    }

  // Calculate vertical movement
    if (keys.has("ArrowUp") || keys.has("KeyW")) {
      this.player.directionY = -4;
    } else if (keys.has("ArrowDown") || keys.has("KeyS")) {
      this.player.directionY = 4;
    } else {
      this.player.directionY = 0;
    }
  }

  handlePlayerCollision(obstacle, index) {
    if (didCollide(this.player.element, obstacle.element)) {
      this.updateLives(); //done
      this.removeObstacle(obstacle, index); //done
      this.checkGameOver(); //done
    }
  }

  handleProjectileCollision(
    oneProjectile,
    projectileIndex,
    oneObstacle,
    obstacleIndex,
  ) {
    if (didCollide(oneProjectile.element, oneObstacle.element)) {
      console.log("collision detected");

      oneProjectile.element.src = "assets/Explosions/exp1preview.gif";

      this.removeObstacle(oneObstacle, obstacleIndex);

      this.score += 3;
      this.scoreElement.innerText = this.score;

      this.pointSound.play();

      setTimeout(() => {
        oneProjectile.element.remove();
      }, 500);

      this.projectiles.splice(projectileIndex, 1);
      return true;
    }
    return false;
  }

  checkGameOver() {
    if (this.lives === 0) {
      this.isGameOver = true;
    }
  }

  gameWon() {
    console.log("game is won");
    const gameEndH1 = document.getElementById("game-end-h1");
    const gameEndP = document.getElementById("game-end-p");
    this.themeMusic.pause();
    this.themeMusic.currentTime = 0;
    const EndSound = new Audio("assets/Sounds/mixkit-discover-587.mp3");
    EndSound.volume = 1;
    EndSound.play();
    EndSound.loop = true;
    //Display functionality
    this.gameContainer.style.display = "none";
    this.endScreen.style.display = "flex";
    this.endScreen.style.flexDirection = "column";
    //Updating Score
    const finalScoreElement = document.getElementById("final-score");
    finalScoreElement.innerText = this.score;
    gameEndH1.innerText = "Too Easy!";
    gameEndP.innerText =
      "Thanks to you, Fjorn-II won't plunge into trash oblivion. You win the planet protector badge!";
  }

  gameOver() {
    console.log("game is over");
    this.themeMusic.pause();
    this.themeMusic.currentTime = 0;

    const EndSound = new Audio("assets/Sounds/mixkit-discover-587.mp3");
    EndSound.volume = 1;
    EndSound.play();
    EndSound.loop = true;
    //Display functionality
    this.gameContainer.style.display = "none";
    this.endScreen.style.display = "flex";
    this.endScreen.style.flexDirection = "column";
    //Updating Score
    const finalScoreElement = document.getElementById("final-score");
    finalScoreElement.innerText = this.score;

    if (this.score < 100) {
      this.gameTip.innerText = "Swap your single-use water bottles for a reusable one. Your future self says: 'Thanks for not making me carry all that plastic!' and you'll look cool doing it. "
     }
    else {
      this.gameTip.innerText = "Let no jar go extinct! Glass may shatter but you won't find micro plastics everywhere..."
    }
  }
}

export default Game;

// //this checks each oneObstacle if it collided with my player
//     const didHitMyShip = this.player.didCollide(oneObstacle);
//     if (didHitMyShip) {
//       //play the hit sound
//       this.hitSound.play();
//       //subtract a life
//       this.lives--;
//       this.player.element.classList.add("got-hit");
//       setTimeout(() => {
//         this.player.element.classList.remove("got-hit");
//       }, 1000);
//       if (this.lives === 0) {
//         this.isGameOver = true;
//       }

//       //update the lives DOM to the new value
//       this.livesElement.innerText = this.lives;
//       this.obstacle.splice(oneObstacleIndex, 1);
//       //remove the red car from the DOM
//       oneObstacle.element.remove();
//     }
//     });
