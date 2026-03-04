//classes allow you to create reusable blueprint for ibjects, supporting inheritance and encapsulation

class Animal {
     name:string;

    constructor(name:string){
        this.name=name;
    }

    move(distance:number){
        console.log('${this.name} moved ${distance} meters.');
    }

}

class Dog extends Animal{
    bark() {
        console.log("Woof!");
    }
}

let dog = new Dog("Rex");
dog.bark();
dog.move(10);
