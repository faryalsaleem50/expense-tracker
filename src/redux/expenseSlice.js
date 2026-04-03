import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import { supabase } from "../supabase/client"



// FETCH EXPENSES
export const fetchExpenses = createAsyncThunk(
"expenses/fetchExpenses",
async ()=>{

const {data,error} = await supabase
.from("expenses")
.select("*")
.order("created_at",{ascending:false})

if(error) throw error

return data
}
)


// ADD EXPENSE
export const addExpense = createAsyncThunk(
"expenses/addExpense",
async (expense)=>{

const {data,error} = await supabase
.from("expenses")
.insert([expense])
.select()

if(error) throw error

return data[0]

}
)


// DELETE EXPENSE
export const deleteExpense = createAsyncThunk(
"expenses/deleteExpense",
async (id)=>{

await supabase
.from("expenses")
.delete()
.eq("id",id)

return id

}
)


// UPDATE EXPENSE
export const updateExpense = createAsyncThunk(
"expenses/updateExpense",
async ({id,updatedData})=>{

const {data,error} = await supabase
.from("expenses")
.update(updatedData)
.eq("id",id)
.select()

if(error) throw error

return data[0]

}
)



const expenseSlice = createSlice({

name:"expenses",

initialState:{
expenses:[],
loading:false,
error:null
},

reducers:{},

extraReducers:(builder)=>{

builder

.addCase(fetchExpenses.pending,(state)=>{
state.loading = true
})

.addCase(fetchExpenses.fulfilled,(state,action)=>{
state.loading = false
state.expenses = action.payload
})

.addCase(fetchExpenses.rejected,(state)=>{
state.loading = false
})



.addCase(addExpense.fulfilled,(state,action)=>{
state.expenses.unshift(action.payload)
})



.addCase(deleteExpense.fulfilled,(state,action)=>{
state.expenses = state.expenses.filter(
exp => exp.id !== action.payload
)
})



.addCase(updateExpense.fulfilled,(state,action)=>{

const index = state.expenses.findIndex(
exp => exp.id === action.payload.id
)

if(index !== -1){
state.expenses[index] = action.payload
}

})

}

})


export default expenseSlice.reducer