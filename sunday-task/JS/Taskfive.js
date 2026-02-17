function power(a, b) {
  let result = 1;
  for (let i = 0; i < b; i++) {
    result *= a;
  }
  return result;
}
function powerRecursive(a, b) {
  if (b === 0) return 1;
  return a * powerRecursive(a, b - 1);
}
function powerIterative(a, b) {
  let result = 1;
  while (b > 0) {
    result *= a;
    b--;
  }
  return result;
}
