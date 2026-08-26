class Shape {
   draw() { console.log("วาดรูปทรง"); }
   area() { console.log("คำนวณพื้นที่"); }
}

class Square extends Shape {
    constructor(public side: number) {super();}
    draw() { console.log(`วาดสี่เหลี่ยมจตุรัส ${this.side}`); }
    area()  {console.log(`พื้นที่ของสี่เหลี่ยมจตุรัส ${this.side} คือ ${this.side} มีพื้นที่${Math.pow(this.side, 2)} `); }
}
class Triangle extends Shape {
    constructor(public base: number, public height: number) {super();}
    draw() { console.log(`วาดสามเหลี่ยมฐาน ${this.base} สูง ${this.height}`); }
    area()  {console.log(`พื้นที่ของสามเหลี่ยมฐาน ${this.base} สูง ${this.height} คือ ${0.5 * this.base * this.height}`); }
}

const shape: Shape[] = [new Square(10), new Triangle(5, 8)];
shape.forEach(s => s.draw());
const square = [new Square(10)];
square.forEach(s => s.draw());
square.forEach(s => s.area());
const triangle = new Triangle(5, 8);
triangle.draw();
triangle.area();