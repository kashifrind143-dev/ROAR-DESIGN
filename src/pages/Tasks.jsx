export default function Tasks({tasks, onOpen, onClaim}){
  return (
    <div className="px-4 pb-40">
      <h2 className="text-xl font-bold mt-2 mb-4">Tasks</h2>
      <div className="space-y-3">
        {tasks.map(t => (
          <div key={t.id} className="glass rounded-xl p-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-white/6 flex items-center justify-center">🏷️</div>
              <div>
                <div className="font-semibold">{t.title}</div>
                <div className="text-xs text-muted">Complete to earn ROAR</div>
              </div>
            </div>
            <div>
              {t.completed ? <span className="text-xs bg-green-600/20 px-3 py-1 rounded-lg">Done</span> : <button onClick={()=>onClaim(t)} className="btn btn-ghost small">Claim</button>}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
