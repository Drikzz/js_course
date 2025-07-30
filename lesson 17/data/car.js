// 17a

class Car {
  
  // 17f
  #brand;
  #model;
  // 17c
  // 17g make speed private, but private properties can't be accessed by the child class, so set it back to public
  speed = 0;
  // 17d
  isTrunkOpen = false;

  constructor(carDetails) {
    this.#brand = carDetails.brand;
    this.#model = carDetails.model;
  }

  // 17c
  go() {
    if ((this.speed + 5) <= 195 && !this.isTrunkOpen) {
      this.speed += 5;
    }
  }

  // or 
  // go() {
  //   if (this.speed <= 195) {
  //     this.speed += 5;
  //   }
  // }

  brake() {
    if (this.speed >= 5) {
      this.speed -= 5;
    }
  }
  
  // or
  // brake() {
  //   if (this.speed >= 5) {
  //     this.speed -= 5;
  //   }
  // }

  // 17d
  openTrunk() {
    this.isTrunkOpen = true;
  }

  closeTrunk() {
    this.isTrunkOpen = false;
  }

  // 17b
  displayInfo() {
    console.log(`${this.#brand} | ${this.#model} | ${this.speed} km/h | ${this.isTrunkOpen}`);
  }
}

// 17e
class RaceCar extends Car {
  // 17f
  #brand;
  #model;
  acceleration;

  constructor(carDetails) {
    super(carDetails);
    this.#brand = carDetails.brand;
    this.#model = carDetails.model;
    this.acceleration = carDetails.acceleration;
  }

  // 17c
  go() {
    if ((this.speed + this.acceleration) <= 300) {
      this.speed += this.acceleration;
    }
  }

  brake() {
    if (this.speed >= 5) {
      this.speed -= 5;
    }
  }

  // 17d
  openTrunk() {
    this.isTrunkOpen = null;
  }

  closeTrunk() {
    this.isTrunkOpen = null;
  }

  displayInfo() {
    console.log(`${this.#brand} | ${this.#model} | ${this.speed} km/h | ${this.acceleration} accel`);
  }
}

const car1 = new Car({
  brand: 'Toyota',
  model: 'Corolla'
});

const car2 = new Car({
  brand: 'Tesla',
  model: 'Model 3'
});

// 17e
const raceCar = new RaceCar({
  brand: 'McLaren',
  model: 'F1',
  acceleration: 30
});

// 17c
car1.closeTrunk();
car1.go();
car1.go();
car1.go();
car1.brake();
car1.openTrunk();

car2.closeTrunk();
car2.openTrunk();
car2.brake();
car2.brake();
car2.brake();
car2.closeTrunk();
car2.go();
car2.go();
car2.go();
car2.go();
car2.go();
car2.go();
car2.go();
car2.go();
car2.go();
car2.go();
car2.go();
car2.go();
car2.go();
car2.go();
car2.go();
car2.go();
car2.go();
car2.go();
car2.go();
car2.go();
car2.go();
car2.go();
car2.go();
car2.go();
car2.go();
car2.go();
car2.go();
car2.go();
car2.go();
car2.go();
car2.go();
car2.go();
car2.go();
car2.go();
car2.go();
car2.go();
car2.go();
car2.go();
car2.go();
car2.brake();
car2.openTrunk();

// 17e
raceCar.closeTrunk();
raceCar.go();
raceCar.go();
raceCar.go();
raceCar.go();
raceCar.go();
raceCar.go();
raceCar.go();
raceCar.go();
raceCar.go();
raceCar.go();
raceCar.openTrunk();
raceCar.displayInfo();

// 17b
car1.displayInfo();
car2.displayInfo();