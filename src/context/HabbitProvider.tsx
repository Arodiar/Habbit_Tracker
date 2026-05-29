import { isSameDay } from "date-fns"
import {type ReactNode } from "react"
import { HabbitContext, type Habbit } from "./useHabbits"
import useLocalStorage from "../hooks/useLocalStorage"


interface HabbitProvederProps {
    children: ReactNode
}
const HabbitProvider = ({ children }: HabbitProvederProps) => {
    const [habbits, setHabbits] = useLocalStorage<Habbit[]>("Habbits", [])
    const addHabbit = (name: string) => {
        setHabbits(curr => [...curr, { id: crypto.randomUUID(), name, completions: [] }])
    }
    const deleteHabbit = (id: string) => {
        setHabbits(curr => curr.filter(h => h.id !== id))
    }
    const toggleHabbit = (id: string, date: Date) => {
        setHabbits(curr => {
            return curr.map(h => {
                if (h.id !== id) return h
                const alreadyDone = h.completions.some(c => isSameDay(c, date))
                const completions = alreadyDone ? h.completions.filter(c => !isSameDay(c, date)) : [...h.completions, date]
                return { ...h, completions }
            })
        })
    }
    return (
        <HabbitContext value={{ habbits, addHabbit, deleteHabbit, toggleHabbit }}>{children}</HabbitContext>
    )
}

export default HabbitProvider