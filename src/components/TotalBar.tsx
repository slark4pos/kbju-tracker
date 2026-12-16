import type { Nutrition } from "../types";

type TotalBarProps = {
    totals: Nutrition
    norm: number | null
}

export function TotalsBar({ totals, norm }: TotalBarProps) {
    const cards = [
        { id: 'kcal', label: 'Калории', value: Math.round(totals.kcal) },
        { id: 'protein', label: 'Белок', value: Math.round(totals.protein) },
        { id: 'fat', label: 'Жиры', value: Math.round(totals.fat) },
        { id: 'carbs', label: 'Углеводы', value: Math.round(totals.carbs) }
    ]

    const eaten = Math.round(totals.kcal)
    const isOver = norm !== null && eaten > norm
    

    return (
        <section className="totals" aria-label="Итоги дня" >
            <div className="totals-cards">
            {
                cards.map((card) => (
            <div className="total" key={card.id}>
                <span className="total-value">{card.value}</span>
                    <span className="total-label"> {card.label}</span>
                </div>
                    ))
    }

            </div>
            {
                norm !== null && (
                    <div className="progress">
                        <progress
                            className={isOver ? 'bar bar-over' : 'bar'}
                            value={Math.min(eaten, norm)}
                            max={norm}
                        />
                            <p className="progress-text">
                                {eaten} из {norm} ккал
                                {isOver && <span className="over"> — норма превышена</span>}
                            </p>
                    </div>
                )
            }
            {norm === null && <p className="hint">Заполните вес, рост и возраст, чтобы увидеть прогресс.</p>}
        </section>
    )
}
