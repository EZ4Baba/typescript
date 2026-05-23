function ProcessData(
  input: number | string,
  config: { reverse: boolean } = { reverse: false }, // default value for config
): string | number {
  // string or number
  if (typeof input === "number") {
    return input * 2; // if input is a number, return double of it
  } else {
    return config.reverse ? input.toLowerCase() : input.toUpperCase(); // if input is a string, return it in uppercase or lowercase based on config
  }
}

console.log(ProcessData(5)); // Output: 10
console.log(ProcessData("Hello"));
