import { isValid } from './task3.js';

console.log('()     ->', isValid('()'));
console.log('()[]{} ->', isValid('()[]{}'));
console.log('(]     ->', isValid('(]'));
console.log('([)]   ->', isValid('([)]'));
console.log('{[]}   ->', isValid('{[]}'));
console.log('""     ->', isValid(''));
