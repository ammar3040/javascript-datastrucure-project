let arr=[3,4,52,41,30,2,4]
let arr2=[1,2,3,4,5,6]


function linearSearch(arr, x) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === x) {
            return i;
        }
    }
    return -1;
}

console.log(linearSearch(arr, 4)); 

function binarySearch(arr, x) {
    let left = 0;
    let right = arr.length - 1;

    while (left <= right) {
        let mid = Math.floor((left + right) / 2);

        if (arr[mid] === x) {
            return mid;
        }

        if (arr[mid] < x) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }
    return -1;
}
console.log(binarySearch(arr, 30));


function twoPtr(arr, target) {
    let left = 0;
    let right = arr.length - 1;

    while (left < right) {
        let sum = arr[left] + arr[right];

        if (sum === target) {
            return [left, right];
        }

        if (sum < target) {
            left++;
        } else {
            right--;
        }
    }
    return [];
}
console.log(twoPtr(arr2, 8));


function kadane(arr) {
    let max = arr[0];
    let crt = arr[0];

    for (let i = 1; i < arr.length; i++) {
        crt = Math.max(arr[i], crt + arr[i]);
        max = Math.max(max, crt);
    }
    return max;
}
console.log(kadane(arr));

function rotatedbinary(arr, x) {
    let left = 0;
    let right = arr.length - 1;

    while (left <= right) {
        let mid = Math.floor((left + right) / 2);

        if (arr[mid] === x) {
            return mid;
        }

        if (arr[left] <= arr[mid]) {
            if (x >= arr[left] && x < arr[mid]) {
                right = mid - 1;
            } else {
                left = mid + 1;
            }
        } else {
            if (x > arr[mid] && x <= arr[right]) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }
    }
    return -1;
}

console.log(rotatedbinary([5,6,1,2,3,4],6));
