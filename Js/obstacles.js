class Obstacles {
  constructor(gameScreen) {
    this.gameScreen = gameScreen;
    this.positions = [
      150, 0, 270, 470, 30, 310, 110, 190, 390, 430, 230, 70, 350, 500,
    ];
    this.randomIndex = Math.floor(Math.random() * this.positions.length);
    this.top = this.positions[this.randomIndex];
    this.left = 1480;
    this.width = 80;
    this.height = 80;
    this.element = document.createElement("img");
    // this.element.src = "assets/Obstacles/Items/Asteroids01.png";
    this.element.style.position = "absolute";
    this.element.style.height = `${this.height}px`;
    this.element.style.width = `${this.width}px`;
    this.element.style.top = `${this.top}px`;
    this.element.style.left = `${this.left}px`;
    //add the image to the screen
    // this.gameScreen.appendChild(this.element);
  }
  move() {
    this.left -= 3;
    this.updatePosition();
  }
  updatePosition() {
    this.element.style.left = `${this.left}px`;
  }
}

class Cardboard extends Obstacles {
  constructor(gameScreen) {
    super(gameScreen);
    this.element.src = "assets/trash assets/box 1 dynamic.png";
    // this.element.style.transform = "rotate(90deg)";
    this.element.style.animation = "15s spin infinite linear"
    this.gameScreen.appendChild(this.element);


  }
}

class Satellite extends Obstacles {
  constructor(gameScreen) {
    super(gameScreen);
    this.element.src = "assets/trash assets/satellite dish.png"
    this.element.style.animation = "5s spin infinite linear"
    // this.element.style.transform = "rotate(90deg)";

    this.gameScreen.appendChild(this.element);
  }
}

class Bottle extends Obstacles {
  constructor(gameScreen) {
    super(gameScreen);

    this.element.src = "assets/trash assets/water bottle clean.png"

    this.width = 25;
    this.height = 50;

    this.element.style.width = `${this.width}px`;
    this.element.style.height = `${this.height}px`;
    this.element.style.animation = "5s spin infinite linear"
    // this.element.style.transform = "rotate(90deg)";

    this.gameScreen.appendChild(this.element);
  }
}

class Animal {
  constructor(gameScreen){
    this.gameScreen = gameScreen;
    
    this.width = 160;
    this.height = 160;
    this.left = 1480;
    this.top = 200;
    
    this.frame = 0;
    this.frameCount = 8;
    
    this.element = document.createElement("div");
    
    this.element.style.position = "absolute";
    this.element.style.width = `${this.width}px`;
    this.element.style.height = `${this.height}px`;

        this.element.style.backgroundPosition = "0px -160px";
    this.element.style.backgroundRepeat = "no-repeat";
    this.element.style.imageRendering = "pixelated";

    this.element.style.left = `${this.left}px`;
    this.element.style.top = `${this.top}px`;

    this.gameScreen.appendChild(this.element);

    this.animate();
  }

  animate() {
    this.animationInterval = setInterval(() => {
      this.frame = (this.frame + 1) % this.frameCount;

      this.element.style.backgroundPosition =
        `-${this.frame * this.width}px -160px`;
    }, 100);
  }

  move() {
    this.left -= 3;
    this.element.style.left = `${this.left}px`;
  
  }
}

class Bird extends Animal{
  constructor(gameScreen) {
    super(gameScreen)

    this.element.style.backgroundImage =
      'url("assets/Pixel Art Bird 16x16/BirdSprite.png")';

  }
}

class Fish extends Animal{
  constructor(gameScreen) {
    super(gameScreen);

    this.element.style.backgroundImage =
      'url("assets/Pixel Art Fish 16x16/FishSprite.png")';
  }
}


export {Obstacles, Cardboard, Satellite, Bottle, Bird, Fish};
