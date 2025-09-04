class Engine {
	start() {
		console.log("mesin nyala");
	}
}

class GPS {
	navigate() {
		console.log("navigasi");
	}
}

class Car {
	constructor() {
		this.engine = new Engine();
		this.gps = new GPS();
	}

	drive() {
		this.engine.start();
		this.gps.navigate();
		console.log("jalan!!!!!1111");
	}
}

let car = new Car();
car.drive();
