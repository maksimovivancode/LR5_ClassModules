export default class Product
{
    static #nextId = 0;
    static #count = 0;
    #id = ++Product.#nextId;
    #name = "Без названия";
    #price;
    #originalPrice;
    #isDelete = false;
    #deleteActive() {
        if(this.#isDelete) {
            throw new Error("Объект был удален!");
        }
    }
    #discount(percent) {
        this.#deleteActive();
        this.#price = Math.round((this.#originalPrice * (1 - percent / 100)) * 100) / 100;
    }
    get id() {
        this.#deleteActive();
        return this.#id;
    }
    get name() {
        this.#deleteActive();
        return this.#name;
    }
    set name(name){
        this.#deleteActive();
        if(typeof name !== "string" || name.trim() === "") throw new TypeError("Имя не может быть пустым!");
        this.#name = name.trim();
    }
    get originalPrice() {
        this.#deleteActive();
        return this.#originalPrice;
    }
    get price() {
        this.#deleteActive();
        return this.#price;
    }
    set price(price){
        this.#deleteActive();
        if(!Number.isInteger(price) || price < 0) throw new TypeError("Цена должна быть целым неотрицательным числом!");
        this.#price = price;
        this.#originalPrice = price;
    }
    constructor(name, price) {
        this.name = name;
        this.price = price;
        Product.#count++;
    }
    show() {
        return `${this.id},${this.name},${this.price}`;
    }
    delete() {
        this.#deleteActive();
        this.#isDelete = true;
        Product.#count--;
    }
    copy() {
       const copy = new Product(this.name, this.price);
       copy.#originalPrice = this.originalPrice;
       return copy;
    }
    discount(percent) {
        if(!Number.isInteger(percent) || percent < 0 || percent > 100) throw new TypeError("Скидка должна быть целым числом от 0 до 100!");
        this.#discount(percent);
    }
    static showCount() {
        return Product.#count;
    }
    static clone(product) {
        if(!(product instanceof Product)) throw new TypeError("Аргумент должен быть объектом класса Product!");
        return product.copy();
    }
}