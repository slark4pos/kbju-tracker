// Прочитать значение из localStorage.
// Если ключа нет или данные испорчены — вернуть запасной вариант.
export function load<T>(key: string, fallback: T): T {
try {
const raw = localStorage.getItem(key)
if (raw === null) return fallback
return JSON.parse(raw) as T
} catch {
return fallback
}
}
// Записать значение в localStorage.
export function save(key: string, value: unknown): void {
try {
localStorage.setItem(key, JSON.stringify(value))
} catch {
// Хранилище может быть недоступно: режим инкогнито,
// запрет куки, переполнение. Молча продолжаем работать.
}
}