import { useState } from "react"
import { supabase } from "../supabase/client"
import { useNavigate, Link } from "react-router-dom"

export default function Login(){

const [email,setEmail] = useState("")
const [password,setPassword] = useState("")

const navigate = useNavigate()

const handleLogin = async (e)=>{
e.preventDefault()

const {error} = await supabase.auth.signInWithPassword({
email,
password
})

if(error){
alert(error.message)
}else{
navigate("/dashboard")
}

}

return(

<div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-blue-500 to-purple-600">

<div className="bg-white p-8 rounded-2xl shadow-lg w-96">

<h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
Login
</h2>

<form onSubmit={handleLogin}>

<input
type="email"
placeholder="Enter your email"
className="w-full p-3 border rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
value={email}
onChange={(e)=>setEmail(e.target.value)}
/>

<input
type="password"
placeholder="Enter your password"
className="w-full p-3 border rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
value={password}
onChange={(e)=>setPassword(e.target.value)}
/>

<button className="w-full bg-blue-500 text-white p-3 rounded-lg hover:bg-blue-600 transition">
Login
</button>

</form>

<p className="text-center text-sm mt-4">
Don't have an account?
<Link to="/signup" className="text-blue-500 ml-1 font-semibold">
Signup
</Link>
</p>

</div>

</div>

)

}