const num = [1, 2, 3, 4, 5];
const filtered = num.filter((value) => value > 2);
console.log(filtered);
const square = filtered.map((i) => i * i);
console.log(square);
const sum = square.reduce((i, j) => i + j, 0);
console.log(sum);