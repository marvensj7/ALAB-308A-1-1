let counter = 0;

function recurse() {
  counter++;
  recurse();
}

try {
  recurse();
} catch (error) {
  console.log("Max call stack size (approx):", counter);
  console.log("Error:", error.message);
}