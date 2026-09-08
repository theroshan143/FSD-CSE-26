function sum(a=0, b=0) {
    return a + b;
}
const add=(...numbers) => {
    // const sum=numbers.reduce((i,s)=>i+s, 0);
    let sum=0;
    for(let i of numbers){
        sum+=i;
    }
    return sum;
}
export  {sum, add};