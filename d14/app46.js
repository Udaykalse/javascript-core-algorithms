function show() {
  console.log(this.v);
}
const b1 = show.bind({ v: 1 });
const b2 = b1.bind({ v: 2 });
b2();
