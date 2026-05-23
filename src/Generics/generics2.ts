function generateArray(length: number, value: string): string[] {
  return new Array(length).fill(value);
}

function createArray<T>(length: number, value: T): T[] {
  return new Array(length).fill(value);
}

const arr1 = createArray<string>(5, "Hello");
const arr2 = createArray<number>(5, 42);

console.log(arr1);
console.log(arr2);

function Pair<T, U>(first: T, second: U): [T, U] {
  return [first, second];
}
