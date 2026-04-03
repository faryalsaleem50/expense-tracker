import { useState, useRef } from "react"
import { useDispatch } from "react-redux"
import { addExpense } from "../redux/expenseSlice"
import { supabase } from "../supabase/client"

export default function ExpenseForm({ closeModal }) {
  const dispatch = useDispatch()
  const titleRef = useRef()

  const [title, setTitle] = useState("")
  const [amount, setAmount] = useState("")
  const [category, setCategory] = useState("")
  const [date, setDate] = useState("")

  const handleSubmit = async (e) => {
    e.preventDefault()

    const { data } = await supabase.auth.getUser()
    const user = data.user

    const expense = {
      title,
      amount,
      category,
      date,
      user_id: user.id
    }

    dispatch(addExpense(expense))

    setTitle("")
    setAmount("")
    setCategory("")
    setDate("")
    titleRef.current.focus()

    if (closeModal) closeModal()
  }

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4">
      <input
        ref={titleRef}
        type="text"
        placeholder="Title"
        className="w-full p-3 border rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      <input
        type="number"
        placeholder="Amount"
        className="w-full p-3 border rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        required
      />

      <input
        type="text"
        placeholder="Category"
        className="w-full p-3 border rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        required
      />

      <input
        type="date"
        className="w-full p-3 border rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        required
      />

      <button className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white p-3 rounded-xl hover:scale-105 transform transition-all shadow-lg">
        Add Expense
      </button>
    </form>
  )
}