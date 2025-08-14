const getTuple = <T , U>(a: T, b: U): [T, U] => {
    return [a, b];
}

let stringPair = getTuple<string, string>("hello", "world");
let numberPair = getTuple<number, string>(1212, "LLL");