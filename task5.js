class Shape {
  Area() {
    console.log("override");
  }
}
class Circle extends Shape {
  constructor(radius) {
    super()
    this.radius = radius;
  }
  Area() {
    console.log(Math.PI * this.radius ** 2);
  }
}
class Triangle extends Shape {
  constructor(a, b, c) {
    super()
    this.a = a;
    this.b = b;
    this.c = c;
  }
  Area() {
    console.log(this.a*this.b*this.c);
  }
}
const c = new Circle(4)
c.Area()
const t = new Triangle(4,5,6)
t.Area()
