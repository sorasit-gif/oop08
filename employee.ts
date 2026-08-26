abstract class Employee {
    constructor(public name: string, public yearsOfExperience: number) {}
    abstract getBaseSalary(): number;
    showProfit(): void { console.log(`ชื่อ: ${this.name} ,ประสบการณ์ทำงาน ${this.yearsOfExperience} ปี`); }
}
class Programmer extends Employee {
    getBaseSalary(): number {
        return 40000;
    }
}
class Manager extends Employee {
    getBaseSalary(): number {
        return 50000;
    }
}
const emp: Employee[] = [
    new Programmer("John", 2),
    new Manager("Jane", 5),
    new Programmer("Alice", 3),
];
emp.forEach(employee => {
    employee.showProfit();
    console.log(`ได้รับเงินเดือน: ${employee.getBaseSalary()}บาท`);
});