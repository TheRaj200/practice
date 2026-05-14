// kitne bar ek number ek Array mai ayaa hai 
let arr = [3,3,4,6,4,7,4,3,7,4,7,9,6,9];
let obj = {};

arr.forEach(function(val){
  obj[val] === undefined ? (obj[val]=1) : obj[val]++;
});
console.log(obj);