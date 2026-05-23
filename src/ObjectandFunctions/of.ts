function createEmployee({ id }: { id: number }): {
  id: number;
  isActive: boolean;
} {
  return {
    id,
    isActive: id % 2 === 0,
  };
}

const firstEmployee = createEmployee({ id: 1 });
const secondEmployee = createEmployee({ id: 2 });
console.log(firstEmployee); // Output: { id: 1, isActive: false }
console.log(secondEmployee); // Output: { id: 2, isActive: true }

function createStudent(student: { id: number; name: string }): void {
  console.log(student.name.toUpperCase());
}

const s1 = {
  id: 1,
  name: "Alice",
  age: 12,
};
createStudent(s1); // Output: ALICE

// createStudent({id:2,name:'Bob', age:13})
// will error because age is not expected and inline object is being passed
