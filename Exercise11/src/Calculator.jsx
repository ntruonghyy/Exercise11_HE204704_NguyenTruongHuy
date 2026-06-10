import { useState } from 'react'

export default function Calculator() {
  const [a, setA] = useState('')
  const [b, setB] = useState('')
  const [op, setOp] = useState('+')
  const [result, setResult] = useState('')

  function compute(e) {
    e?.preventDefault?.()
    const x = parseFloat(a)
    const y = parseFloat(b)
    if (Number.isNaN(x) || Number.isNaN(y)) {
      setResult('Invalid input')
      return
    }
    let r
    if (op === '+') r = x + y
    else if (op === '-') r = x - y
    else if (op === '*') r = x * y
    else if (op === '/') {
      if (y === 0) {
        setResult('Cannot divide by 0')
        return
      }
      r = x / y
    }
    setResult(String(r))
  }

  return (
    <div className="calculator">
      <h2>Calculator</h2>
      <form className="calc-form" onSubmit={compute}>
        <label>
          First:
          <input value={a} onChange={(e) => setA(e.target.value)} />
        </label>
        <label>
          Second:
          <input value={b} onChange={(e) => setB(e.target.value)} />
        </label>
        <label>
          Operator:
          <select value={op} onChange={(e) => setOp(e.target.value)}>
            <option value="+">+</option>
            <option value="-">-</option>
            <option value="*">*</option>
            <option value="/">/</option>
          </select>
        </label>
        <button type="submit">Compute</button>
      </form>
      <div className="calc-result">
        <label>Result:</label>
        <input readOnly value={result} />
      </div>
    </div>
  )
}
