type Valuetype = string | number | boolean;

let value: Valuetype;
const random = Math.random();

value = random < 0.33 ? "Hello" : random < 0.66 ? 42 : true;

function checkValue(val: Valuetype): void {
  if (typeof val === "string") {
    console.log(val.toLowerCase());
    return;
  } else if (typeof val === "number") {
    console.log(val.toFixed(2));
    return;
  }
  console.log("boolean");
}

checkValue(value);

type Dog = { readonly type: "dog"; breed: string; bark(): void };
type Cat = { readonly type: "cat"; breed: string; meow(): void };

type Animal = Dog | Cat;

function makeSound(animal: Animal): void {
  if (animal.type === "dog") {
    animal.bark();
    return;
  }
  animal.meow();
}

const myDog: Dog = {
  type: "dog",
  breed: "Labrador",
  bark() {
    console.log("Woof!");
  },
};
const myCat: Cat = {
  type: "cat",
  breed: "Siamese",
  meow() {
    console.log("Meow!");
  },
};

makeSound(myDog);
makeSound(myCat);
