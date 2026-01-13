import { useMemo, useState } from 'react'
import './App.css'

const presetTips = [5, 10, 12, 15, 18, 20]

const currencyFormatter = new Intl.NumberFormat('pl-PL', {
  style: 'currency',
  currency: 'PLN',
  minimumFractionDigits: 2,
})

const percentageFormatter = new Intl.NumberFormat('pl-PL', {
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
})

const initialTotals = {
  totalTip: 0,
  totalWithTip: 0,
  perPerson: 0,
}

const formatCurrency = (value) =>
  currencyFormatter.format(Number.isFinite(value) ? value : 0)

const formatPercentage = (value) =>
  `${percentageFormatter.format(Number.isFinite(value) ? Math.max(value, 0) : 0)}%`

function App() {
  const [bill, setBill] = useState('')
  const [tip, setTip] = useState('10')
  const [selectedTip, setSelectedTip] = useState(10)
  const [people, setPeople] = useState('2')

  const calculation = useMemo(() => {
    const parsedBill = parseFloat(String(bill).replace(',', '.'))
    const parsedTip = parseFloat(String(tip))
    const parsedPeople = parseInt(String(people), 10)

    const validBill = Number.isFinite(parsedBill) && parsedBill > 0
    const validTip = Number.isFinite(parsedTip) && parsedTip >= 0
    const validPeople = Number.isFinite(parsedPeople) && parsedPeople > 0

    if (!validBill || !validTip || !validPeople) {
      return {
        billValue: parsedBill,
        tipValue: parsedTip,
        peopleValue: parsedPeople,
        validBill,
        validTip,
        validPeople,
        totals: initialTotals,
      }
    }

    const totalTip = parsedBill * (parsedTip / 100)
    const totalWithTip = parsedBill + totalTip
    const perPerson = totalWithTip / parsedPeople

    return {
      billValue: parsedBill,
      tipValue: parsedTip,
      peopleValue: parsedPeople,
      validBill,
      validTip,
      validPeople,
      totals: {
        totalTip,
        totalWithTip,
        perPerson,
      },
    }
  }, [bill, tip, people])

  const { totals, validBill, validTip, validPeople, tipValue, peopleValue } =
    calculation

  let statusMessage = 'Uzupełnij dane powyżej, aby zobaczyć podsumowanie.'

  if (bill !== '' && !validBill) {
    statusMessage = 'Kwota rachunku powinna być większa od zera.'
  } else if (tip !== '' && !validTip) {
    statusMessage = 'Wysokość napiwku nie może być ujemna.'
  } else if (people !== '' && !validPeople) {
    statusMessage = 'Liczba osób musi być większa od zera.'
  } else if (validBill && validTip && validPeople) {
    statusMessage = `Każda osoba zapłaci ${formatCurrency(totals.perPerson)}.`
  }

  return (
    <div className="app">
      <header className="app__header">
        <h1>Kalkulator napiwków</h1>
        <p>
          Wprowadź kwotę rachunku, wybierz wysokość napiwku i sprawdź, ile
          zapłaci każda osoba.
        </p>
      </header>

      <main className="app__main">
        <form
          className="calculator"
          onSubmit={(event) => event.preventDefault()}
        >
          <div className="field">
            <label htmlFor="bill">Kwota rachunku</label>
            <div
              className={`input-wrapper${
                bill !== '' && !validBill ? ' input-wrapper--error' : ''
              }`}
            >
              <span className="input-prefix">zł</span>
              <input
                id="bill"
                type="number"
                inputMode="decimal"
                min="0"
                step="0.01"
                placeholder="np. 125.50"
                value={bill}
                onChange={(event) => setBill(event.target.value)}
              />
            </div>
          </div>

          <div className="field">
            <span>Wybierz wysokość napiwku</span>
            <div className="tip-grid">
              {presetTips.map((value) => (
                <button
                  key={value}
                  type="button"
                  className={`tip-button${
                    selectedTip === value ? ' tip-button--active' : ''
                  }`}
                  onClick={() => {
                    setTip(String(value))
                    setSelectedTip(value)
                  }}
                >
                  {value}%
                </button>
              ))}

              <label
                className={`tip-custom${
                  selectedTip === 'custom' ? ' tip-button--active' : ''
                }`}
              >
                <span>Inny</span>
                <input
                  type="number"
                  min="0"
                  step="1"
                  value={selectedTip === 'custom' ? tip : ''}
                  placeholder="np. 17"
                  onChange={(event) => {
                    setSelectedTip('custom')
                    setTip(event.target.value)
                  }}
                />
                <span className="tip-custom__suffix">%</span>
              </label>
            </div>
          </div>

          <div className="field">
            <label htmlFor="people">Liczba osób</label>
            <div
              className={`input-wrapper${
                people !== '' && !validPeople ? ' input-wrapper--error' : ''
              }`}
            >
              <span className="input-prefix" aria-hidden="true">
                👥
              </span>
              <input
                id="people"
                type="number"
                inputMode="numeric"
                min="1"
                step="1"
                value={people}
                onChange={(event) => setPeople(event.target.value)}
              />
            </div>
            <span className="hint">
              Podaj dodatnią liczbę osób dzielących rachunek.
            </span>
          </div>

          <p className="status-message">
            <span className="status-indicator" aria-hidden="true">
              i
            </span>
            {statusMessage}
          </p>
        </form>

        <section className="summary" aria-live="polite">
          <h2>Podsumowanie</h2>

          <div className="summary__grid">
            <div className="summary__row">
              <span className="summary__label">
                Kwota napiwku
                <small>łącznie</small>
              </span>
              <span className="summary__value">
                {formatCurrency(totals.totalTip)}
              </span>
            </div>

            <div className="summary__row">
              <span className="summary__label">
                Rachunek z napiwkiem
                <small>suma</small>
              </span>
              <span className="summary__value">
                {formatCurrency(totals.totalWithTip)}
              </span>
            </div>

            <div className="summary__row">
              <span className="summary__label">
                Na osobę
                <small>kwota końcowa</small>
              </span>
              <span className="summary__value">
                {formatCurrency(totals.perPerson)}
              </span>
            </div>
          </div>

          <p className="summary__note">
            {validBill && validTip && validPeople
              ? `Przy napiwku ${formatPercentage(tipValue)} każda z ${peopleValue} osób płaci ${formatCurrency(
                  totals.perPerson,
                )}.`
              : 'Wprowadź wszystkie dane, aby zobaczyć dokładne podsumowanie.'}
          </p>
        </section>
      </main>
    </div>
  )
}

export default App
