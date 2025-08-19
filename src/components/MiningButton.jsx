export default function MiningButton({onClick}){
  return (
    <div className="flex justify-center mt-4">
      <button onClick={onClick} className="glow-btn px-8 py-4 rounded-full text-xl font-bold shadow-glow-sm active:scale-95">
        Roar
      </button>
    </div>
  )
}
