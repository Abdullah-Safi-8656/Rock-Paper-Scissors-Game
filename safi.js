 let score = JSON.parse(localStorage.getItem('score'));

if (score === null) {
  score = {
    wins: 0,
    losses: 0,
    ties: 0
  };
}

UpdateScore();

function plyerGame(playerMove) {
  const computerMove = Computermove();
  let result = '';

  if (playerMove === 'Scissors') {
    if (computerMove === 'Rock') {
      result = 'You Lose 😞';
    } else if (computerMove === 'Paper') {
      result = 'You Win 🎉';
    } else {
      result = 'Tie 🤝';
    }
  } else if (playerMove === 'Paper') {
    if (computerMove === 'Rock') {
      result = 'You Win 🎉';
    } else if (computerMove === 'Paper') {
      result = 'Tie 🤝';
    } else {
      result = 'You Lose 😞';
    }
  } else if (playerMove === 'Rock') {
    if (computerMove === 'Rock') {
      result = 'Tie 🤝';
    } else if (computerMove === 'Paper') {
      result = 'You Lose 😞';
    } else {
      result = 'You Win 🎉';
    }
  }

  if (result.includes('Win')) {
    score.wins += 1;
  } else if (result.includes('Lose')) {
    score.losses += 1;
  } else {
    score.ties += 1;
  }

  localStorage.setItem('score', JSON.stringify(score));
  UpdateScore();

  document.querySelector('.js-result').innerHTML = result;

  document.querySelector('.js-moves').innerHTML = `
    You
    <img src="${playerMove.toLowerCase()}-emoji.png" class="move-icon" alt="${playerMove}" />
    -
    Computer
    <img src="${computerMove.toLowerCase()}-emoji.png" class="move-icon" alt="${computerMove}" />
  `;
}

function UpdateScore() {
  document.querySelector('.js-score').textContent =
    `Wins: ${score.wins} Losses: ${score.losses} Ties: ${score.ties}`;
}

function Computermove() {
  const randomNumber = Math.random();
  if (randomNumber < 0.5) {
    return 'Rock';
  } else if (randomNumber < 0.75) {
    return 'Paper';
  } else {
    return 'Scissors';
  }
}
