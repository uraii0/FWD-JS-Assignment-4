let N = parseInt(prompt("Enter N:"));
let seed = parseInt(prompt("Enter seed:"));

let m = 1;
let sum = 0;
let skip = seed + 2;

while (true) {
    if (m % skip !== 0) {
        sum += m;
    }

    if (sum >= N) {
        break;
    }

    m++;
}

alert(m + " " + sum);