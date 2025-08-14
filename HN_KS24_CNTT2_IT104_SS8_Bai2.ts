function greet<T extends boolean>(flag: T): void {
    if(flag) {
        console.log("Xin chào");
    } else {
        console.log("Tạm biệt");
    }
}

let isHello = true;
greet(isHello);  