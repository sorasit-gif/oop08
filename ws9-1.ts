abstract class Appliance {
    constructor(public brand: string) {}
    abstract turnOn(): void;
}
class WashingMachine extends Appliance {
    constructor(brand: string, public washMode: string = "Normal") {
        super(brand);
    }
    turnOn(): void {
        console.log(`${this.brand} WashingMachine is starting in ${this.washMode} mode.`);
    }
}
class Refrigerator extends Appliance {
    constructor(brand: string, public temperature: number = 4) {
        super(brand);
    }
    turnOn(): void {
        console.log(`${this.brand} Refrigerator is on. Cooling temperature is set to ${this.temperature}°C.`);
    }
}
const washingMachine = new WashingMachine("Samsung", "Eco");
const refrigerator = new Refrigerator("LG", 3);
washingMachine.turnOn();
refrigerator.turnOn();