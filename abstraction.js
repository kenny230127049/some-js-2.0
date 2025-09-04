class Animal {
	constructor() {
		if (new.target === Animal) {
			throw new Error("Animal abstract class mas");
		}
	}
	
	makeSound() {
		throw new Error("implementasi di subclass >:(");
	}
}

class Dog extends Animal {
	makeSound() {
		return "awoo";
	}
}

class Cat extends Animal {
	makeSound() {
		return ":3";
	}
}

class Horse extends Animal {
	makeSound() {
		return "ei ei ei ei mun";
	}
}

let animal = new Horse();
console.log(animal.makeSound());