// Пищевая ценность. Везде, где встречается этот тип,
// числа означают количество на 100 граммов.
export type Nutrition = {
kcal: number
protein: number
fat: number
carbs: number
}
// Продукт из каталога.
export type Product = {
id: string
name: string
kcal: number
protein: number
fat: number
carbs: number
}
// Один ингредиент внутри блюда.
export type DishItem = {
productId: string
grams: number
}
// Готовое блюдо — название плюс список ингредиентов.
export type Dish = {
id: string
name: string
items: DishItem[]
}
// Запись дневника. Хранит снимок КБЖУ на момент добавления:
// если потом поправить каталог, старые записи не поедут.
export type DiaryEntry = {
id: string
name: string
grams: number
per100: Nutrition
date: string // формат 'ГГГГ-ММ-ДД'
}
// Личные данные для расчёта нормы.
// Все поля — строки, потому что приходят из полей ввода.
export type Profile = {
weight: string
height: string
age: string
gender: string
activity: string
}