// prime_check.js
// Checks primality of a big integer and searches for the nearest prime.

function modPow(base, exponent, mod) {
  base = base % mod;
  let result = 1n;
  while (exponent > 0n) {
    if (exponent & 1n) result = (result * base) % mod;
    exponent = exponent >> 1n;
    base = (base * base) % mod;
  }
  return result;
}

function isProbablePrime(n) {
  if (n < 2n) return false;
  const smallPrimes = [2n,3n,5n,7n,11n,13n,17n,19n,23n,29n,31n,37n];
  for (const p of smallPrimes) {
    if (n === p) return true;
    if (n % p === 0n) return false;
  }

  // write n-1 as d * 2^s
  let d = n - 1n;
  let s = 0n;
  while ((d & 1n) === 0n) {
    d >>= 1n;
    s += 1n;
  }

  const witnesses = [2n, 3n, 5n, 7n, 11n, 13n, 17n];
  for (let a of witnesses) {
    if (a % n === 0n) return true;
    // ensure 2 <= a <= n-2
    if (a > n - 2n) a = 2n;
    let x = modPow(a, d, n);
    if (x === 1n || x === n - 1n) continue;
    let composite = true;
    for (let r = 1n; r < s; r++) {
      x = (x * x) % n;
      if (x === n - 1n) {
        composite = false;
        break;
      }
    }
    if (composite) return false;
  }
  return true;
}

function findNearestPrime(n, maxSteps = 1000000) {
  if (n <= 2n) return 2n;
  if (n % 2n === 0n) n -= 1n; // make odd starting point for search checking

  // Check the number itself first
  if (isProbablePrime(n)) return n;

  for (let i = 1n; i <= BigInt(maxSteps); i += 1n) {
    const lower = n - 2n * i; // keep odd
    if (lower >= 2n && isProbablePrime(lower)) return lower;
    const upper = n + 2n * i;
    if (isProbablePrime(upper)) return upper;
  }
  return null;
}

const inputStr = "1234566785858596595595959696474885952110713";
const n = BigInt(inputStr);
console.log('Number:', inputStr);
const prime = isProbablePrime(n);
console.log('Is prime (probable):', prime);
if (!prime) {
  console.log('Searching nearest prime (may take a short while)...');
  const nearest = findNearestPrime(n, 500000n);
  if (nearest) console.log('Nearest prime found:', nearest.toString());
  else console.log('No nearby prime found within search limit.');
} else {
  console.log('The number is probably prime.');
}

// Note: Uses Miller-Rabin with a small witness set; for very large numbers increase
// witnesses or iterations for higher confidence.
