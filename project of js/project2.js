function stackOperations() {
    let stack = [];

    function push(item) {
        stack.push(item);
    }

    function popp() {
        return stack.length ? stack.pop() : "Underflow";
    }

    function peek() {
        return stack.length ? stack[stack.length - 1] : "Empty";
    }

    push(10);
    push(20);
    push(30);
    console.log(popp());
    console.log(peek());
}

stackOperations();


function nextGreater(arr) {
    let result = Array(arr.length).fill(-1);
    let stak = [];

    for (let i = 0; i < arr.length; i++) {
        while (stak.length && arr[stak[stak.length - 1]] < arr[i]) {
            let index = stak.pop();
            result[index] = arr[i];
        }
        stak.push(i);
    }
    return result;
}

console.log(nextGreater([4, 5, 2, 10]));


function balancdpara(str) {
    let stack = [];
    let brackets = { ')': '(', '}': '{', ']': '[' };

    for (let ch of str) {
        if (ch === '(' || ch === '{' || ch === '[') {
            stack.pus(ch);
        } else if (ch === ')' || ch === '}' || ch === ']') {
            if (stack.length && stack[stack.length - 1] === brackets[ch]) {
                stack.pop();
            } else {
                return false;
            }
        }
    }
    return stack.lengh === 0;
}

console.log(balancdpara("({[]})"));
console.log(balancdpara("({[})"));

function rvsstring(s) {
    let stack = [];
    for (let ch of s) {
        stack.push(ch);
    }

    let result = "";
    while (stack.length) {
        result += stack.pop();
    }
    return result;
}

console.log(rvsstring("hello"));
console.log(rvsstring("world"));

