// --- Step 1: plain recursive flatten ---
function flatten(arr) {
  const result = [];
  for (const item of arr) {
    if (Array.isArray(item)) {
      result.push(...flatten(item));
    } else {
      result.push(item);
    }
  }
  return result;
}

function trampoline(fn, ...args) {
  let result = fn(...args);
  while (typeof result === "function") {
    result = result();
  }
  return result;
}

// --- Step 2 & 3: trampolined flatten ---
function flattenStep(input, output = []) {
  if (input.length === 0) return output;
  const [first, ...rest] = input;
  return Array.isArray(first)
    ? () => flattenStep([...first, ...rest], output)
    : () => flattenStep(rest, [...output, first]);
}

function flattenTrampolined(arr) {
  return trampoline(flattenStep, arr);
}

// --- Test ---
const nested = [1, [2, [3, [4, [5, [6]]]]], 7];
console.log(flatten(nested));
console.log(flattenTrampolined(nested));