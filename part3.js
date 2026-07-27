const output = document.getElementById("primes");

function isPrime(num) {
    if (num < 2) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false;
    }
    return true;
}

function showPrimesDeferred(n) {
    let i = 2;

    function processNext() {
        if (i > n) {
            alert("Calculation finished!");
            return;
        }
        if (isPrime(i)) {
            output.textContent += i + " ";
        }
        i++;
        setTimeout(processNext, 0);   // yield so the browser can paint
    }

    processNext();
}

showPrimesDeferred(10000);