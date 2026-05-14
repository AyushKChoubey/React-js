import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment, incrementByAmount, reset } from './store/counterSlice'
import './App.css'

function App() {
  const [amount, setAmount] = useState('5')
  const count = useSelector((state) => state.counter.value)
  const dispatch = useDispatch()

  const handleAddAmount = () => {
    const parsedAmount = Number(amount)
    if (!Number.isNaN(parsedAmount)) {
      dispatch(incrementByAmount(parsedAmount))
    }
  }

  return (
    <main className="app">
      <section className="panel">
        <h1>Redux Global State Demo</h1>
        <p>
          The counter value below is stored in the Redux store and accessed globally.
        </p>

        <div className="count">Count: {count}</div>

        <div className="button-row">
          <button onClick={() => dispatch(increment())}>Increment</button>
          <button onClick={() => dispatch(decrement())}>Decrement</button>
          <button onClick={() => dispatch(reset())}>Reset</button>
        </div>

        <div className="amount-row">
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            aria-label="Increment by amount"
          />
          <button onClick={handleAddAmount}>Increment By Amount</button>
        </div>
      </section>

      <section className="panel summary">
        <h2>What this demonstrates</h2>
        <ul>
          <li>
            <strong>Store:</strong> Created with <code>configureStore</code>.
          </li>
          <li>
            <strong>Reducer:</strong> <code>counterSlice</code> handles state updates.
          </li>
          <li>
            <strong>Actions:</strong> <code>increment</code>, <code>decrement</code>,{' '}
            <code>incrementByAmount</code>, and <code>reset</code>.
          </li>
          <li>
            <strong>Global Access:</strong> <code>useSelector</code> reads state and{' '}
            <code>useDispatch</code> sends actions from components.
          </li>
        </ul>
      </section>
    </main>
  )
}

export default App
