const arr: (number | string)[] = [1, 2, 3, "four", "five"];

// Fix place and type of elements in tuple
const arr2: [string, number] = ["hello", 23]; // can add or change places in array

// WONT ERROR EVENT WEHN WE AREE PUSHING ELEMENTS BEYOND THE DEFINED LENGTH OF THE TUPLE
const data1: [number, number, number] = [1, 2, 3];
data1.push(4); // no error
data1.push(5);
data1.push(6);
console.log(data1); // Output: [1, 2, 3, 4, 5, 6]

//SOLUTION

const data2: readonly [number, number, number] = [1, 2, 3];
// data2.push(4);

let person: [string, number?] = ["Alice"];
