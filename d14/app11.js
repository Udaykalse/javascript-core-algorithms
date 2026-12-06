function curryFn(a) {
  return function funB(b) {
    return function fun(c) {
      return a + b + c;
    };
  };
}

console.log(curryFn(1)(2)(3));
