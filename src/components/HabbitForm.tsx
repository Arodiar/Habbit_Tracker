import { useState, type SubmitEvent } from "react"
import Button from "./Button"
import { useHabbits } from "../context/useHabbits"




export const HabbitForm = () => {
    const [name, setName] = useState('')
    const {addHabbit} = useHabbits()
    const handleSubmit = (e: SubmitEvent) => {
        e.preventDefault()
        if (name.trim() === "") return
        setName("")
        addHabbit(name)
    }
    return (
        <>
            <form className="flex gap-2" onSubmit={handleSubmit}>
                <input
                    value={name}
                    onChange={e => setName(e.target.value)}
                    className="flex-1 rounded-lg bg-zinc-800 px-4
                py-2 outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
                    placeholder="New habbit..." />
                <Button disabled={name.trim() === ""} 
                className="rounded-lg px-4 py-2 font-medium">Add habbit</Button>
            </form>
        </>
    )
}
