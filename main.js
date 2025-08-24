class Cars {
    constructor(model, color, wheels) {
        this.model = model
        this.color = color
        this.wheels = wheels
    }

    start() {
        console.log(this.model + 'заведена')
    }
}


class Passenger extends Cars {
    #mileage = 60000

    constructor(model, color, wheels, weight ) {
        super(model, color, wheels)
        this.weight = weight
    }

    start() {
        this.#fuelSupply()
        this.#startEngine()
        console.log(this.model + ' заведена')
    }
    #fuelSupply() {
        console.log('Подача топлива..')
    }
    #startEngine() {
        console.log('Запуск двигателя..')
    }
}

class Minivan extends Cars {
    #mileage = 47000
    constructor(model, color, wheels, doors) {
        super(model, color, wheels)
        this.doors = doors
    }

    start() {
        console.log(this.model + " заведена");
    }
}

class ElectricCar extends Cars {
    #mileage = 45000
    constructor(model, color, wheels, battery) {
        super(model, color, wheels)
        this.battery = battery
    }

    start() {
        console.log(this.model + " заведена")
    }
}

const cars = [
    new Passenger('Mersedes', 'black', 4, 1500),
    new Minivan('Toyota Sienna', 'white', 4, 4),
    new ElectricCar('Tesla', 'blue', 4, 82)
];
console.log(cars)
cars.forEach(car => car.start());

