interface Person {
  name: string;
  getDetails(): string;
}
interface Dogowner {
  dogname: string;
  getDogDetails(): string;
}

//added one more property to Person interface
interface Person {
  age: number;
}

const p1: Person = {
  age: 30,
  name: "Alice",
  getDetails() {
    return `Name: ${this.name}, Age: ${this.age}`;
  },
};

console.log(p1.age); // Output: 30

//Extendng
interface Employee extends Person {
  employeeId: number;
}

interface Manager extends Dogowner, Person {
  managePeople(): void;
}

const jane: Employee = {
  name: "Jane",
  age: 28,
  employeeId: 123,
  getDetails() {
    return `Name: ${this.name}, Age: ${this.age}, Employee ID: ${this.employeeId}`;
  },
};

const bob: Manager = {
  name: "Bob",
  age: 40,
  dogname: "Rex",
  getDetails() {
    return `Name: ${this.name}, Age: ${this.age}`;
  },
  managePeople() {},
  getDogDetails() {
    return `Dog Name: ${this.dogname}`;
  },
};
