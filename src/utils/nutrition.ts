import type { DiaryEntry, DishItem, Nutrition, Product } from '../types'
// Нулевая пищевая ценность. Используется как начальное
// значение при суммировании и как ответ для пустого списка.
export const EMPTY_NUTRITION: Nutrition = {
    kcal: 0,
    protein: 0,
    fat: 0,
    carbs: 0
}
// Умножить все четыре числа на коэффициент.
export function scale(value: Nutrition, k: number): Nutrition {
    return {
        kcal: value.kcal * k,
        protein: value.protein * k,
        fat: value.fat * k,
        carbs: value.carbs * k
    }
}
// Сложить две пищевые ценности.
export function add(a: Nutrition, b: Nutrition): Nutrition {
    return {
        kcal: a.kcal + b.kcal,
        protein: a.protein + b.protein,
        fat: a.fat + b.fat,
        carbs: a.carbs + b.carbs
    }
}

// КБЖУ порции: значения на 100 г, умноженные на долю от сотни.
export function portion(per100: Nutrition, grams: number): Nutrition {
    return scale(per100, grams / 100)
}

// Сумма КБЖУ по списку записей дневника.
export function sumEntries(entries: DiaryEntry[]): Nutrition {
    return entries.reduce(
        (total, entry) => add(total, portion(entry.per100, entry.grams)),
            EMPTY_NUTRITION
    )
}
// КБЖУ составного блюда в пересчёте на 100 г готового блюда.
export function dishPer100(items: DishItem[], products: Product[]): Nutrition {
    let totalGrams = 0
    let total = EMPTY_NUTRITION
    for (const item of items) {
        const product = products.find((p) => p.id === item.productId)
        if (!product) continue
        totalGrams = totalGrams + item.grams
        total = add(total, portion(product, item.grams))
    }
    if (totalGrams === 0) return EMPTY_NUTRITION
    return scale(total, 100 / totalGrams)
}
// Суммарный вес блюда — нужен, чтобы положить его в дневник целиком.
export function dishGrams(items: DishItem[]): number {
    return items.reduce((sum, item) => sum + item.grams, 0)
}