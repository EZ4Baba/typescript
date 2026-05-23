type Employee = {
  id: number;
  name: string;
  department: string;
};

type Manager = {
  id: number;
  name: string;
  employees: Employee[];
};

type Staff = Employee | Manager;

const alice: Employee = {
  id: 1,
  name: "alice",
  department: "HR",
};
const steve: Employee = {
  id: 2,
  name: "steve",
  department: "IT",
};
const bob: Manager = {
  id: 2,
  name: "Bob",
  employees: [alice, steve],
};

function printStaffDetails(staff: Staff): void {
  if ("employees" in staff) {
    console.log(
      `Manager: ${staff.name}, Employees: ${staff.employees.map((e) => e.name).join(", ")}`,
    );
    return;
  }
  console.log(`Employee: ${staff.name}, Department: ${staff.department}`);
}

printStaffDetails(bob);
printStaffDetails(alice);
printStaffDetails(steve);
