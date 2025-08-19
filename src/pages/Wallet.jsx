export default function Wallet({connected, onConnect}){
  return (
    <div className="px-4 pb-40">
      <div className="mt-6 glass rounded-2xl p-6 text-center">
        <div className="text-2xl font-bold">Connect Wallet</div>
        <div className="text-xs text-muted mt-2">Connect to withdraw real ROAR tokens (coming soon)</div>
        <button onClick={onConnect} className="mt-4 glow-btn px-6 py-3 rounded-xl">Connect Wallet</button>
      </div>
    </div>
  )
}
