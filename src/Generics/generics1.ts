const arr1: number[] = [1, 2, 3, 4, 5];

const arr2: Array<number> = [1, 2, 3, 4, 5];

//-----------------------------
function generic<T>(arg: T): T {
  return arg;
}

const somestring = generic<string>("Hello, World!");
const someNumber = generic<number>(42);

//-----------------------------------
interface GenericInterface<T> {
  value: T;
  getValue: () => T;
}

const genericObject: GenericInterface<string> = {
  value: "Hello, TypeScript!",
  getValue: function () {
    return this.value;
  },
};

async function someFn(): Promise<string> {
  return "Hello, World!";
}
