const p1 = {
  name: "Sidharth",
  intro() {
    console.log("I am " + this.name);
  },
};

const p2 = { name: "Parvej" };

p1.intro.call(p2);
