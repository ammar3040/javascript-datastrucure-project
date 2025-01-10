function queue() {
    let que = [];

    function enqueu(item) {
        que.push(item);
    }

    function dequeu() {
        return que.length ? que.shift() : "Underflow";
    }

    function front() {
        return que.length ? que[0] : "Empty";
    }

    enqueu(10);
    enqueu(20);
    enqueu(30);
    console.log(dequeu());
    console.log(front());
}

queue();
// Stack Using Two Queues

function stackque() {
    let q1 = [];
    let q2 = [];

    function pus(x) {
        q2.push(x);

        while (q1.length) {
            q2.push(q1.shift());
        }

        let temp = q1;
        q1 = q2;
        q2 = temp;
    }

    function popp() {
        return q1.length ? q1.shift() : "Underflow";
    }

    pus(10);
    pus(20);
    pus(30);
    console.log(popp());
    console.log(popp());
    console.log(popp());
}


stackque();

// Queue Using Two Stacks
function queuestk() {
    let stack1 = [];
    let stack2 = [];

    function enqueu(x) {
        stack1.push(x);
    }

    function dequeu() {
        if (!stack2.length) {
            while (stack1.length) {
                stack2.push(stack1.pop());
            }
        }
        return stack2.length ? stack2.pop() : "Underflow";
    }

    enqueu(10);
    enqueu(20);
    enqueu(30);
    console.log(dequeu());
    console.log(dequeu());
    console.log(dequeu());
}

queuestk();
