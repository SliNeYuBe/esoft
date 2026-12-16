import { deepClone } from './task2.js';

class User {
  constructor(name) {
    this.name = name;
  }
  sayHi() {
    return `Привет, ${this.name}`;
  }
}

const sym = Symbol('secret');

const original = new User('Иван');
original.nested = { arr: [1, 2, { deep: 'ok' }] };
original.date = new Date('2026-01-01T00:00:00Z');
original.map = new Map([[{ key: 1 }, { value: 'mapVal' }]]);
original.set = new Set([{ item: 'setVal' }]);
original.fn = () => 67;
original[sym] = 'значение по символу';

original.self = original;

const copy = deepClone(original);

copy.name = 'Пётр';
copy.nested.arr[2].deep = 'ИЗМЕНЕНО';
copy.date.setFullYear(2030);

console.log('1. Разные ссылки на объект:', original !== copy);
console.log('2. Вложенный объект не задет:', original.nested.arr[2].deep === 'ok');
console.log('3. Date скопирована независимо:', original.date.getFullYear() === 2026);
console.log('4. Map и Set скопированы:', copy.map instanceof Map && copy.set instanceof Set);
console.log('5. Циклическая ссылка работает:', copy.self === copy && copy.self !== original);
console.log('6. Символ сохранён:', copy[sym] === 'значение по символу');
console.log('7. Функция скопирована:', copy.fn() === 42);
console.log('8. Прототип сохранён:', copy instanceof User && copy.sayHi() === 'Привет, Пётр');
