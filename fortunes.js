const getFortune = () => {
  const fortunes = require('./fortune.json');
  const randomIndex = Math.floor(Math.random() * fortunes.length);
  return fortunes[randomIndex];
}

module.exports = getFortune;