console.log('script is running');


//=============================================
//SHAYMA'S PAGE - Stars
//Made with love by Cleophas
//=============================================

const starsContainer = document.getElementById('stars-container');
console.log(starsContainer);
const numberOfStars = 150;

function createStars () {
  const star = document.createElement('div');
  star.classList.add('star');
  star.innerHTML = '&#9733;';

  const x = Math.random() * 100;
  const y = Math.random() * 100;
  const size = Math.floor(Math.random() * 10 + 5);
  const duration = Math.random() * 3 + 2;
  const delay = Math.random() * 5;

  star.style.left = x + '%';
  star.style.top = y + '%';
  star.style.fontSize = size + 'px';
  star.style.animationDuration = duration + 's';
  star.style.animationDelay = delay + 's';

  starsContainer.appendChild(star);
}

for (let i = 0; i < numberOfStars; i++) {
  createStars();
}

const numberOfSmallStars = 500;

function createSmallStars () {
  const small = document.createElement('div');
  small.classList.add('star-small');

  const x = Math.random() * 100;
  const y = Math.random() * 100;
  const duration = Math.random() * 4 + 2;
  const delay = Math.random() * 6;

  small.style.left = x + '%';
  small.style.top = y + '%';
  small.style.animationDuration =duration + 's';
  small.style.animationDelay = delay + 's';

  starsContainer.appendChild(small);
}

for (let i = 0; i < numberOfSmallStars; i++) {
  createSmallStars();
}