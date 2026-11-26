export function didCollide(element1, element2){
    const playerRect = element1.getBoundingClientRect();
    const obstacleRect = element2.getBoundingClientRect();

    return (
      playerRect.left < obstacleRect.right &&
      playerRect.right > obstacleRect.left &&
      playerRect.top < obstacleRect.bottom &&
      playerRect.bottom > obstacleRect.top
    );
  }
