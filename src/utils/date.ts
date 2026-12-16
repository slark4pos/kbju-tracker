// Дата в формате дд-мм-гггг 
export function toISO(date: Date): string {
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1). padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    return `${day}-${month}-${year}`
}

export function todayISO(): string {
    return toISO(new Date())
}

// Сдвинуть дату на несколько дней вперёд или назад
export function shiftDays(iso: string, days: number): string {
    const [day, month, year] = iso.split('-').map(Number)
    const date = new Date(year, month - 1, day)
    date.setDate(date.getDate() + days)
    return toISO(date)
}

export function formatHuman(dateKey: string): string {
    const [day, month, year] = dateKey.split('-').map(Number)
    const date = new Date(year, month - 1, day)
    const dayAndMonth = date.toLocaleDateString('ru-RU', {
        day: 'numeric',
        month: 'long'
    })
    return `${dayAndMonth} ${year} года`
}