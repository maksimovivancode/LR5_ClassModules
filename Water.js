import Product from "./Product.js";
export default class Water extends Product {
    static #instanceCount = 0;
    static get inStock() {
        return Water.#instanceCount > 0;
    }
    #isCarbonated = false;
    get isCarbonated() {
        return this.#isCarbonated;
    }
    set isCarbonated(value) {
        if (typeof value !== "boolean") {
            throw new TypeError("isCarbonated должен быть boolean");
        }
        this.#isCarbonated = value;
    }
    constructor(name, price, isCarbonated = false) {
        super(name, price);
        this.isCarbonated = isCarbonated;
        Water.#instanceCount++;
    }
    delete() {
        super.delete();
        Water.#instanceCount--;
    }
    copy() {
       return new Water(this.name, this.price, this.isCarbonated);
    }
    show() {
        return `${super.show()}, isCarbonated: ${this.isCarbonated}`;
    }
}
