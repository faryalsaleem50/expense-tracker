import { useState, useEffect } from "react"
import { useDispatch } from "react-redux"
import { updateExpense } from "../redux/expenseSlice"

export default function ExpenseModal({ expense, closeModal }) {
  const dispatch = useDispatch()

  const [title, setTitle] = useState("")
  const [amount, setAmount] = useState("")
  const [category, setCategory] = useState("")
  const [date, setDate] = useState("")

  useEffect(() => {
    if (expense) {
      setTitle(expense.title)
      setAmount(expense.amount)
      setCategory(expense.category)
      setDate(expense.date)
    }
  }, [expense])

  const handleUpdate = (e) => {
    e.preventDefault()
    dispatch(
      updateExpense({
        id: expense.id,
        updatedData: { title, amount, category, date }
      })
    )
    closeModal()
  }

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
      <div className="bg-white p-6 rounded-2xl w-96 shadow-2xl">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">Edit Expense</h2>

        <form onSubmit={handleUpdate} className="space-y-4">
          <input
            type="text"
            className="w-full p-3 border rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <input
            type="number"
            className="w-full p-3 border rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />

          <input
            type="text"
            className="w-full p-3 border rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />

          <input
            type="date"
            className="w-full p-3 border rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />

          <div className="flex justify-between">
            <button className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-5 py-2 rounded-xl hover:scale-105 transform transition-all shadow-lg">
              Update
            </button>
            <button
              type="button"
              onClick={closeModal}
              className="bg-gray-400 text-white px-5 py-2 rounded-xl hover:scale-105 transform transition-all shadow-lg"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}