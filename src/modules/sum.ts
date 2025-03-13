export function sumSmallNumbers(a: number, b: number): number {
  if(a < 0 || b < 0 || a > 9 || b > 9) {
    throw new Error('Numbers must be between 0 and 9');
  }
  return a + b;
}

export function sumLargeNumbers(a: number, b: number): number {
  if (b === 0) {
    return a; 
  }

  let sum = a ^ b;
  let carry = (a & b) << 1;

  return sumLargeNumbers(sum, carry);
}

export function multiply(a: number, b: number): number {
  let result = 0;

  for (let i = 0; i < b; i++) {
    result = result + a; 
  }

  return result;
}
