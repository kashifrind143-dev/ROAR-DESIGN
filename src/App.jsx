import { useEffect, useState } from 'react'
import TopBar from './components/TopBar'
import TabBar from './components/TabBar'
import Home from './pages/Home'
import Tasks from './pages/Tasks'
import Wallet from './pages/Wallet'
import Frens from './pages/Frens'
import { useLocalStorage } from './useLocalStorage'

export default function App(){
  const [tab, setTab] = useState('home')
  const [balance, setBalance] = useLocalStorage('balance', 9074)
  const [tasks, setTasks] = useLocalStorage('tasks', [
    {id:'t1', title:'Follow ROAR on X', reward:90, completed:false},
    {id:'t2', title:'Join Telegram Channel', reward:200, completed:false},
    {id:'t3', title:'Invite a friend', reward:500, completed:false},
  ])

  const user = { name: 'Kashif', initials: 'K' }

  useEffect(()=>{
    const tg = window?.Telegram?.WebApp
    if(tg){ try{ tg.ready(); tg.expand(); }catch(_){} }
  },[])

  const handleMine = ()=> setBalance(b => b + 1)
  const handleOpenTask = (t)=> window.open(t.url || '#', '_blank')
  const handleClaimTask = (t)=>{
    setTasks(prev => prev.map(x => x.id===t.id?{...x, completed:true}:x))
    setBalance(b => b + t.reward)
  }
  const handleConnect = ()=> alert('Wallet connect not implemented (UI only)')

  return (
    <div className="min-h-screen max-w-md mx-auto">
      <TopBar user={user} />
      <div className="pt-2">
        {tab==='home' && <Home balance={balance} onMine={handleMine} tasks={tasks} onOpenTask={handleOpenTask} onClaimTask={handleClaimTask} />}
        {tab==='tasks' && <Tasks tasks={tasks} onOpen={handleOpenTask} onClaim={handleClaimTask} />}
        {tab==='frens' && <Frens />}
        {tab==='wallet' && <Wallet connected={false} onConnect={handleConnect} />}
      </div>
      <TabBar tab={tab} setTab={setTab} />
    </div>
  )
}
