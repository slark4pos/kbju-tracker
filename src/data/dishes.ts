// Блюдо хранит не калории, а состав.

import { products } from "./products";

// КБЖУ считается из продуктов — см. dishPer100 в utils/nutrition.ts
export const dishes: Dish[] = [
    {
        id: 'oatmeal-banana',
        name: 'Овсянка с бананом',
        items: [
            { productId: 'oatmeal', grams: 250 },
            { productId: 'banana', grams: 100 },
            { productId: 'yogurt', grams: 100}
        ]
    },
    {
        id: 'chicken-rice',
        name: 'Курица с рисом и сыром',
        items: [
            { productId: 'chicken-breast', grams: 150 },
            { productId: 'rice', grams: 200 },
            { productId: 'cheese-ligth', grams: 50 }
        ]
    },
    {
        id: 'omlette',
        name: 'Омлет',
        items: [
            { productId: 'egg', grams: 110 },
            { productId: 'milk', grams: 50}
        ]
    },
    {
        id: 'veggie-salad',
        name: 'Овощной салат',
        items: [
            { productId: 'tomato', grams: 100 },
            { productId: 'cucumber', grams: 100},
            { productId: 'onion', grams: 20},
            { productId: 'oil-olive', grams: 10}
        ]
    },
    {
        id: 'salmon-rice',
        name: 'Лосось с рисом',
        items: [
            {productId: 'salmon', grams: 150},
            {productId: 'rice', grams: 200},
            {productId: 'broccoli', grams: 100},
            {productId: 'cheese-ligth', grams: 50}
        ]
    }
]