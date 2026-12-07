import Water from "./Water.js";

const waters = [
    new Water("Aqua Minerale", 15, true),
    new Water("Borjomi", 20, true),
]

alert(waters.map(water => water.show()).join("\n"));