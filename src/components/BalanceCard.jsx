import { useEffect, useState } from 'react'
export default function BalanceCard({ balance }){
  const [display, setDisplay] = useState(balance)
  useEffect(()=>{
    let raf, start=null
    const duration = 600
    const from = display
    const to = balance
    const diff = to - from
    function step(ts){
      if(!start) start=ts
      const t = Math.min(1,(ts-start)/duration)
      setDisplay(Math.floor(from + diff*t))
      if(t<1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return ()=> cancelAnimationFrame(raf)
  },[balance])
  return (
    <div className="glass rounded-2xl p-5 text-center">
      <div className="text-sm text-muted">Total Balance</div>
      <div className="text-5xl font-extrabold mt-2">{display.toLocaleString()} <span className="text-base font-medium">ROAR</span></div>
      <div className="text-xs text-muted mt-2">Keep mining to increase your ROAR</div>
    </div>
  )
}
