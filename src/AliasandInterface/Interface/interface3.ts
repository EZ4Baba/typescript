interface Person {
  name: string;
}

interface Dogowner extends Person {
  dogname: string;
}

interface Manager extends Person {
  managePeople(): void;
  delegateTasks(): void;
}

function getEmployee(): Person | Dogowner | Manager {
  const random = Math.random();
  if (random < 0.33) {
    return {
      name: "Alice",
    };
  } else if (random < 0.66) {
    return {
      name: "Bob",
      dogname: "Rex",
    };
  }
  return {
    name: "Charlie",
    managePeople() {
      console.log("Managing people...");
    },
    delegateTasks() {
      console.log("Delegating tasks...");
    },
  };
}

const employee: Person | Dogowner | Manager = getEmployee();
console.log(`Employee Name: ${employee.name}`);

// TYPE GUARD RETURN;
// WHEN THIS FN RETURN TRUE THEN WE KNOW THAT THE OBJECT IS OF TYPE MANAGER
function isManager(obj: Person | Dogowner | Manager): obj is Manager {
  return "managePeople" in obj && "delegateTasks" in obj;
}

if (isManager(employee)) {
  employee.managePeople();
  employee.delegateTasks();
}
