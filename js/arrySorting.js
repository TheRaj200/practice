// find second largest number in the array

let a = [2,4,1,3,4,3,6];

let arr = [...new Set(a)].sort(function(a,b){
    return b-a;
});;

console.log(arr[1]);