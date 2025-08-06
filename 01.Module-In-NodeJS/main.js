const math = require("./math");
function lower(val1, val2) {
  return val1 * val2;
}
console.log("Addition :", math.add(3, 5));
console.log("Subtraction :", math.sub(7, 5));
console.log("Higher :", math.higher(lower));
