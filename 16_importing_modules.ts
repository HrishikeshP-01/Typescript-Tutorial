import XXYY, { add, sub } from './15_writing_modules'
import { mul as multiplication } from './15_writing_modules'

// ./ means look in the same directory
// ../ means look in the parent directory
// This is known as relative import
// We also have path import which makes it easier for large projects where we can set up alias import parths
console.log(add(1, 2));

XXYY(); // XXYY is test() as test is the default import of 15_writing_modules.ts