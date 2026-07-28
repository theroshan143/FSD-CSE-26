let a=[1, 2, 3];
let filtered = a.filter((value) => value > 1);
console.log(filtered);
const c=a.map(i => i*2);
console.log(c);
const sum=c.reduce((i, j) => i + j, 0);
console.log(sum)