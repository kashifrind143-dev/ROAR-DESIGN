import BalanceCard from '../components/BalanceCard'
import MiningButton from '../components/MiningButton'
import TaskCard from '../components/TaskCard'

export default function Home({balance, onMine, tasks, onOpenTask, onClaimTask}){
  return (
    <div className="px-4 pb-40">
      <div className="mt-3">
        <BalanceCard balance={balance} />
      </div>

      <div className="mt-4">
        <MiningButton onClick={onMine} />
      </div>

      <div className="mt-6 space-y-3">
        <div className="text-sm text-muted font-semibold">Tasks</div>
        {tasks.map(t => <TaskCard key={t.id} task={t} onOpen={onOpenTask} onClaim={onClaimTask} />)}
      </div>
    </div>
  )
}
