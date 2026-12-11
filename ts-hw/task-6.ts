/*
    Обов'язкові та необов'язкові поля:
    Є інтерфейс User з ключами:
    name (string), age (number), email (string)
    
    Задача:
    a) Створити тип FullUser, де всі поля обов'язкові.
    b) Створити тип PartialUser, де всі поля необов'язкові.
*/

interface User {
    name: string;
    age: number;
    email: string;
}

// a) Усі поля обов'язкові
type FullUser = Required<User>;

// b) Усі поля необов'язкові
type PartialUser = Partial<User>;

const fullUser: FullUser = { name: "Іван", age: 25, email: "ivan@example.com" };
const partialUser: PartialUser = { name: "Олена" };
