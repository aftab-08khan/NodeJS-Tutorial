function add(num1, num2) {
  return num1 + num2;
}
function sub(num1, num2) {
  return num1 - num2;
}

function higher(func) {
  return func(5, 5);
}
module.exports = { add, sub, higher };
