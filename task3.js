class Vehicle {
  constructor(make, model, year) {
    this.make = make;
    this.model = model;
    this.year = year;
  }
}

class Car extends Vehicle {
  constructor(make, model, year, doors) {
    super(make, model, year);
    this.doors = doors;
  }

  display() {
    console.log(this.make, this.model, this.year, this.doors);
  }
}

const c = new Car("BMW", "f30", 2020, 4);
c.display();
