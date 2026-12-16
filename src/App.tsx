import { useState } from 'react'
import './App.css'
import { products } from './data/products'
import { calculateNorm } from './utils/calories'
import type { DiaryEntry, Product } from './types'
import { ProductRow } from './components/ProductRow'
import { formatHuman, todayISO } from './utils/date'
import { TotalsBar } from './components/TotalBar'
import { sumEntries } from './utils/nutrition'



function App() {

  const [weight, setWeight] = useState('')
  const [height, setHeight] = useState('')
  const [age, setAge] = useState('')
  const [gender, setGender] = useState('male')
  const [activity, setActivity] = useState('1.2')
  const [query, setQuery] = useState('')
  const [diary, setDiary] = useState<DiaryEntry[]>([])

  function addProduct(product: Product, grams: number) {
    const entry: DiaryEntry = {
      id: crypto.randomUUID(),
      name: product.name,
      grams,
      per100: product,
      date: todayISO()
    }
    setDiary([...diary, entry])
  }

  const norm = calculateNorm({ weight, height, age, gender, activity })

  const foundProducts = products.filter((product) =>
    product.name.toLowerCase().includes(query.toLowerCase())
  )

  const totals = sumEntries(diary)

  return (

    <div className="app">
      <header className="header">
        <h1>КБЖУ-трекер</h1>
        <p className='date'>{formatHuman(todayISO())}</p>
      </header>

      <TotalsBar totals={totals} norm={norm}/>

      <main className='meals'>
        <section className='calc'>
          <h2>Мои данные</h2>
          <div className='field'>
            <label htmlFor='weight'>Вес, кг</label>
            <input
              id='weight'
              type='number'
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
            />
          </div>

          <div className='field'>
            <label htmlFor='height'>Рост, см</label>
            <input
              id='height'
              type='number'
              value={height}
              onChange={(e) => setHeight(e.target.value)}
            />
          </div>

          <div className='field'>
            <label htmlFor='age'>Возраст</label>
            <input
              id='age'
              type='number'
              value={age}
              onChange={(e) => setAge(e.target.value)}
            />
          </div>

          <div className='field'>
            <label htmlFor='gender'>Пол</label>
            <select
              id='gender'
              value={gender}
              onChange={(e) => setGender(e.target.value)}
            >
              <option value='male'>Мужской</option>
              <option value='female'>Женский</option>
            </select>
          </div>

          <div className='field'>
            <label htmlFor='activity'>Ваша активность</label>
            <select
              id="activity"
              value={activity}
              onChange={(e) => setActivity(e.target.value)}
            >
              <option value='1.2'>Минимальная(Сидячий образ жизни)</option>
              <option value='1.375'>Низкая</option>
              <option value='1.55'>Средняя</option>
              <option value='1.725'>Высокая</option>
              <option value='1.9'>Очень высокая</option>
            </select>
          </div>

          {norm !== null
            ? <p>Ваша норма: {norm} ккал</p>
            : <p className='hint'>Заполните вес, рост и возраст</p>}

        </section>
        <h2>Приёмы пищи</h2>
        <ul className='field' role='list'>
          {diary.map((entry) => (
            <li className='product' key={entry.id}>
              <span>{entry.name}</span>
              <span>{entry.grams} гр</span>
              <span>{Math.round(entry.per100.kcal * entry.grams / 100)} кл</span>
            </li>
          ))}
        </ul>

        {diary.length === 0 && <p className='empty'>Пока ничего не добавлено</p>}

        <h2>Продукты</h2>
        <div className='field'>
          <label htmlFor='search'>Поиск</label>
          <input
            id='search'
            type='search'
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <ul className='products' role="list">
          {foundProducts.map((product) => (
            <ProductRow key={product.id} product={product} onAdd={addProduct} />
          ))}
        </ul>

        {foundProducts.length === 0 && <p className='empty'>Ничего не найдено</p>}

      </main>

      <footer>
        <button className="add">Добавить продукт</button>
      </footer>
    </div >
  )
}
export default App