const { __esModule } = require("@babel/generator");

function getUpperCase(string) {
  return string.toUpperCase();
}

function getLowerCase(string) {
  return string.toLowerCase();
}

function getSentenceCase(string) {
  return string.charAt(0).toUpperCase() + string.slice(1).toLowerCase();
}

function getProperCase(string) {
  return string
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
}

module.exports = {
  getUpperCase,
  getLowerCase,
  getSentenceCase,
  getProperCase,
};
