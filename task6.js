class Employee {
  constructor(name, salary) {
    this.name = name;
    this.salary = salary;
  }

  annual_salary() {
    return this.salary * 12;
  }
}

class Manager extends Employee {
  constructor(name, salary, departments, bonus) {
    super(name, salary);
    this.departments = departments;
    this.bonus = bonus;
  }

  annual_salary() {
    const salary = super.annual_salary();
    return salary + (salary * this.bonus);
  }
}
const manager = new Manager("Ali", 3000, ["IT", "HR"], 0.1);

console.log(manager.annual_salary());
