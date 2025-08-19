export default function TopBar({user}){
  return (
    <div className="flex items-center justify-between px-4 py-3">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-white/6 flex items-center justify-center text-lg font-bold">{user.initials}</div>
        <div>
          <div className="text-sm">Hello,</div>
          <div className="font-semibold">{user.name}</div>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <button className="text-sm text-white/70 small">⚙</button>
        <div className="w-9 h-9 rounded-lg bg-white/3 flex items-center justify-center">⋯</div>
      </div>
    </div>
  )
}
