function deepClone(value, visited = new WeakMap()) {
  if (value === null || (typeof value !== 'object' && typeof value !== 'function')) {
    return value;
  }

  if (typeof value === 'function') {
    return value;
  }

  if (visited.has(value)) {
    return visited.get(value);
  }

  if (value instanceof Date) {
    return new Date(value.getTime());
  }

  if (value instanceof RegExp) {
    const clonedRegExp = new RegExp(value.source, value.flags);
    clonedRegExp.lastIndex = value.lastIndex;
    return clonedRegExp;
  }

  if (value instanceof Map) {
    const clonedMap = new Map();
    visited.set(value, clonedMap);
    value.forEach((val, key) => {
      clonedMap.set(deepClone(key, visited), deepClone(val, visited));
    });
    return clonedMap;
  }

  if (value instanceof Set) {
    const clonedSet = new Set();
    visited.set(value, clonedSet);
    value.forEach((val) => {
      clonedSet.add(deepClone(val, visited));
    });
    return clonedSet;
  }

  if (ArrayBuffer.isView(value)) {
    return new value.constructor(value.buffer.slice(0));
  }

  if (value instanceof ArrayBuffer) {
    return value.slice(0);
  }

  const prototype = Object.getPrototypeOf(value);
  const clone = Array.isArray(value) ? [] : Object.create(prototype);

  visited.set(value, clone);

  const keys = Reflect.ownKeys(value);
  for (const key of keys) {
    const descriptor = Object.getOwnPropertyDescriptor(value, key);

    if (descriptor) {
      if ('value' in descriptor) {
        descriptor.value = deepClone(descriptor.value, visited);
      }
      Object.defineProperty(clone, key, descriptor);
    }
  }

  return clone;
}

export { deepClone };
