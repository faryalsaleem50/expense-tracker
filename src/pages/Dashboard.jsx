import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { fetchExpenses, deleteExpense } from "../redux/expenseSlice"
import { supabase } from "../supabase/client"
import { useNavigate } from "react-router-dom"
import ExpenseForm from "../components/ExpenseForm"
import ExpenseModal from "../components/ExpenseModal"

export default function Dashboard() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { expenses } = useSelector(state => state.expenses)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedExpense, setSelectedExpense] = useState(null)

  useEffect(() => {
    dispatch(fetchExpenses())
  }, [dispatch])

  const totalExpense = expenses.reduce((sum, exp) => sum + Number(exp.amount), 0)

  const handleFormSubmit = () => setIsModalOpen(true)
  const closeModal = () => { setIsModalOpen(false); setSelectedExpense(null) }
  const handleEdit = (expense) => setSelectedExpense(expense)

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut()
    if (!error) {
      navigate("/")  // redirect to login page
    } else {
      alert("Logout failed: " + error.message)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-500 to-pink-500 p-6 md:p-10">
      <div className="max-w-3xl mx-auto">
        {/* Header with Logout */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-4xl font-extrabold text-gray-800 drop-shadow-lg">
            Expense Tracker
          </h1>
          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl shadow-lg transition-all"
          >
            Logout
          </button>
        </div>

        {/* Expense Form */}
        <div className="bg-white p-6 rounded-2xl shadow-xl mb-6">
          <ExpenseForm closeModal={handleFormSubmit} />
        </div>

        {/* Floating Icon */}
        {!isModalOpen && (
          <button
            onClick={() => setIsModalOpen(true)}
            className="fixed bottom-6 right-6 bg-gradient-to-tr from-blue-900 to-purple-900 text-white p-5 rounded-full shadow-2xl hover:scale-110 transform transition-all z-50 flex items-center justify-center text-2xl"
            title="Open Expenses"
          >
            💰
          </button>
        )}

        {/* Side Modal */}
        <div
          className={`fixed top-0 right-0 h-full w-80 bg-white shadow-2xl transform transition-transform duration-300 z-50 flex flex-col justify-between rounded-l-3xl overflow-hidden ${
            isModalOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="p-6 overflow-y-auto flex-1">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold text-gray-800">Expenses</h2>
              <button
                className="text-gray-500 hover:text-gray-800 text-xl font-bold transition-all"
                onClick={closeModal}
              >
                ✕
              </button>
            </div>

            {expenses.length === 0 ? (
              <p className="text-gray-400 text-center mt-10">No expenses yet</p>
            ) : (
              expenses.map((exp) => (
                <div
                  key={exp.id}
                  className="flex justify-between items-center p-4 mb-3 border rounded-xl shadow-sm hover:shadow-lg transition-all bg-gradient-to-r from-white via-gray-50 to-white"
                >
                  <div>
                    <div className="font-semibold text-gray-800">
                      {exp.title} – <span className="text-red-500 font-bold">${exp.amount}</span>
                    </div>
                    <div className="text-sm text-gray-500">
                      {exp.category} • {exp.date}
                    </div>
                  </div>
                  <div className="flex flex-col space-y-1">
                    <button
                      className="text-blue-600 hover:text-blue-800 font-semibold text-sm"
                      onClick={() => handleEdit(exp)}
                    >
                      Edit
                    </button>
                    <button
                      className="text-red-600 hover:text-red-800 font-semibold text-sm"
                      onClick={() => dispatch(deleteExpense(exp.id))}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Total Spent */}
          <div className="p-4 bg-pink-500  text-white text-lg font-bold text-center shadow-inner">
            Total Spent: ${totalExpense}
          </div>
        </div>

        {/* Edit Expense Modal */}
        {selectedExpense && (
          <ExpenseModal expense={selectedExpense} closeModal={closeModal} />
        )}
      </div>
    </div>
  )
}