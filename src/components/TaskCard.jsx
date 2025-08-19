export default function TaskCard({task, onOpen, onClaim}){
  return (
    <div className="glass rounded-xl p-3 flex items-center justify-between gap-3">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-xl bg-white/6 flex items-center justify-center text-lg">🏷️</div>
        <div>
          <div className="font-semibold">{task.title}</div>
          <div className="text-xs text-muted">+{task.reward} ROAR</div>
        </div>
      </div>
      <div className="flex items-center gap-2">
        {!task.completed && <button onClick={()=>onOpen(task)} className="text-xs btn-ghost small">Open</button>}
        {!task.completed ? <button onClick={()=>onClaim(task)} className="btn btn-ghost small">Claim</button> : <span className="text-xs bg-green-600/20 px-3 py-1 rounded-lg">Done</span>}
      </div>
    </div>
  )
}
