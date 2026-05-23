type Student = {
  name: string;
  age: number;
};

type Product = {
  name: string;
  price: number;
};

const student: Student = {
  name: "Adish",
  age: 22,
};
const product: Product = {
  name: "Laptop",
  price: 1000,
};

function printNameBad<T extends Student | Product>(arg: T): void {
  // TS will not check if name property exists in the arg
  console.log(arg.name);
}
// TS will check if name property exists in the arg
function PrintName<T extends { name: string }>(arg: T): void {
  console.log(arg.name);
}

PrintName(student);
PrintName(product);
