function identity<T>(arg: T): T{
    return arg;
}

let output = identity<String>("myString");
console.log(output);