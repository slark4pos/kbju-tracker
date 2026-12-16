
import type { Profile } from '../types'
// Суточная норма калорий по формуле Миффлина — Сан Жеора.
// Возвращает null, если данных недостаточно.
export function calculateNorm(profile: Profile): number | null {
const weight = Number(profile.weight)
const height = Number(profile.height)
const age = Number(profile.age)
const activity = Number(profile.activity)
// Проверка «что хорошо», а не «что плохо»:
// отсекает пустую строку, ноль, минус и NaN одним сравнением.
if (!(weight > 0) || !(height > 0) || !(age > 0)) {
return null
}
// Базовый обмен: сколько тело тратит в полном покое.
const genderShift = profile.gender === 'male' ? 5 : -161
const bmr = 10 * weight + 6.25 * height - 5 * age + genderShift
// Поправка на физическую активность.
return Math.round(bmr * activity)
}