export default function TabBar({tab,setTab}){
  const Item = ({id,label,icon}) => (
    <button onClick={()=>setTab(id)} className={"flex-1 py-3 flex flex-col items-center " + (tab===id? "text-white":"text-white/60")}>
      <div className={"w-9/12 rounded-xl px-2 py-1 " + (tab===id? "bg-white/6": "")}>{icon}</div>
      <div className="mt-1 text-xs">{label}</div>
    </button>
  )
  return (
    <div className="fixed bottom-4 left-0 right-0 flex justify-center pointer-events-auto">
      <div className="mx-auto max-w-md bg-black/30 backdrop-blur rounded-3xl p-2 flex gap-2 glass glow-outline">
        <Item id="home" label="Home" icon="🏠" />
        <Item id="tasks" label="Tasks" icon="📝" />
        <Item id="frens" label="Frens" icon="👥" />
        <Item id="wallet" label="Wallet" icon="👛" />
      </div>
    </div>
  )
}
