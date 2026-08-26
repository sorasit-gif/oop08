class Animal {
    constructor(public name: string) {}
    makeSound() {
        console.log(`${this.name} makes a sound.`);
    }
}
class Cat extends Animal {

}
const animal = new Animal ("Diego");
animal.makeSound();
const cat = new Cat ("Mittens");
cat.makeSound()