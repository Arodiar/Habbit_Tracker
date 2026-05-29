import {format, isFuture, isSameDay, subDays } from "date-fns"
import Button from "./Button"
import { useHabbits, type Habbit } from "../context/useHabbits"



interface HabbitListProps {
    visibleDates: Date[]
}
const HabbitList = ({visibleDates}: HabbitListProps) => {
    const {habbits} = useHabbits()
    if (habbits.length === 0) {
        return <h1 className="text-center text-zinc-500 py-12">
            No habbits yet. Add one above to get started
        </h1>
    }
    return (
        <div className="flex flex-col gap-3">
            {habbits.map(habbit => (
                <HabbitItem key={habbit.id} visibleDates={visibleDates} habbit={habbit}></HabbitItem>
            ))}
        </div>
    )
}
interface HabbitItemProps {
    habbit: Habbit
    visibleDates: Date[]
}
const HabbitItem = ({ visibleDates, habbit }: HabbitItemProps) => {
    const {deleteHabbit, toggleHabbit} = useHabbits()
    
    
    const streak = Fire(habbit.completions)
    return (
        <div className="rounded-xl bg-zinc-800 p-4 flex flex-col gap-3">
            <div className="flex items-center justify-between">
                <div className="flex gap-3 items-center">
                    <span className="font-medium">{habbit.name}</span>
                    {streak !== 0 && (
                        <span className="text-sm text-amber-400">🔥 {streak}</span>
                    )}
                </div>
                <Button variant="angry" className="text-sm" onClick={() => deleteHabbit(habbit.id)}>Delete</Button>
            </div>
            <div className="flex gap-1.5">
                {visibleDates.map(date => (
                    <Button
                        className="flex flex-1 flex-col items-center gap-0.5 rounded-lg text-sm"
                        key={date.toISOString()}
                        disabled={isFuture(date)}
                        onClick={() => toggleHabbit(habbit.id, date)}
                        variant={habbit.completions.some(d => isSameDay(date, d)) ? "primary" : "secondary"}>
                        <span className="font-medium">{format(date, "EEE")}</span>
                        <span className="font-medium">{format(date, "d")}</span>
                    </Button>
                ))}
            </div>
        </div>
    )
}
const Fire = (completions: Date[]) => {
    let streak = 0
    let date = new Date()
    while (completions.some(c => isSameDay(c, date))) {
        streak++
        date = subDays(date, 1)
    }
    return streak
}
export default HabbitList