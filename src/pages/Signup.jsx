import { useState } from "react"
import { supabase } from "../supabase/client"
import { useNavigate, Link } from "react-router-dom"

export default function Signup(){

const [email,setEmail] = useState("")
const [password,setPassword] = useState("")

const navigate = useNavigate()

const handleSignup = async (e)=>{
e.preventDefault()

const {error} = await supabase.auth.signUp({
email,
password
})

if(error){
alert(error.message)
}else{
alert("Signup successful")
navigate("/")
}

}

return(

<div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-purple-500 to-pink-500">

<div className="bg-white p-8 rounded-2xl shadow-lg w-96">

<h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
Create Account
</h2>

<form onSubmit={handleSignup}>

<input
type="email"
placeholder="Enter your email"
className="w-full p-3 border rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-purple-400"
value={email}
onChange={(e)=>setEmail(e.target.value)}
/>

<input
type="password"
placeholder="Create password"
className="w-full p-3 border rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-purple-400"
value={password}
onChange={(e)=>setPassword(e.target.value)}
/>

<button className="w-full bg-purple-500 text-white p-3 rounded-lg hover:bg-purple-600 transition">
Signup
</button>

</form>

<p className="text-center text-sm mt-4">
Already have account?
<Link to="/" className="text-purple-500 ml-1 font-semibold">
Login
</Link>
</p>

</div>

</div>

)

}