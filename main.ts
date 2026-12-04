import type { user } from "./Interface.ts";

const a: Omit<user,'email'> = {
  name: "jaswant",
  age: 27,
};

console.log(a);
