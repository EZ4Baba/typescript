const somevalue: any = "value";
const strlen: number = (somevalue as string).length;

type cat = {
  name: string;
};

type dog = {
  breed: string;
};

let catString = '{"name": "Whiskers"}';
let dogString = '{"breed": "Golden Retriever"}';

const catObject = JSON.parse(catString) as cat;
const dogObject = JSON.parse(dogString) as dog;

catObject.name;
dogObject.breed;

const wrongObject = JSON.parse(dogString) as cat;
wrongObject.name; // undefined
