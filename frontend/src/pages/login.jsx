import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom';
import API from "../components/api"
import { email } from 'zod';
import { jwtDecode } from "jwt-decode";



function Login() {
  //const [email, setEmail] = useState(" ")
  //const [pass,setPass] = useState(" ")
  const location=useLocation();
  const [logindata,setLogindata]=useState({
    email:" ",
    password:" "
  })
  const[registerdata,setregisterdata]=useState({
    email:" ",
    password:" "
  })
  //const location=useLocation();
  const navigate=useNavigate();

  function handlechange(e){
    e.preventDefault();
    setLogindata({
      ...logindata,
      [e.target.name]:e.target.value
  })

  }
  const formsubmit=async(event)=>{
    event.preventDefault();
  try{
             const response=await API.post("/api/auth/login",logindata)
            if(response.data.success===true){
              localStorage.setItem("token",response.data.token)
             const decode=jwtDecode(response.data.token)
            if(decode.role==="admin"){
                alert("login successful!")
               navigate("/admin/admindashboard",{state:response.data.message})
            }else{
                 alert("login successful!")
               navigate("/dashboard",{state:response.data.message})
            }
            }
        }catch(error){
        console.log(error)
    }
    } 
  return(
  <div className="h-screen bg-white-100 flex justify-center items-center">
    {/*}
    <div>
      <input type="email" placeholder="Enter your email" required value={email} onChange={(e)=>setEmail(e.target.value)}></input>
      <input type="password" placeholder="Enter your password" required value={pass} onChange={(e)=>setPass(e.target.value)}></input>
      <button type="submit" onClick={console.log(name,email,pass)}>Submit</button>
      <button type="submit" onClick={()=>print()}>Submit</button>
    </div>
    */}
    <form onSubmit={formsubmit}className="bg-white p-2 rounded-lg shadow-md w-80 flex flex-col gap-3">
      <h1 className="font-bold text-center">LOGIN</h1>
      <input type="email" placeholder="Enter your email" required name="email" onChange={handlechange}
      className="border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-black-400"/>
      <input type="password" placeholder="Enter your password" required name="password" onChange={handlechange}
     className="border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-black-400"/>
      <button type="submit" className="bg-blue-500 text-black p-2 rounded hover:bg-green-700 font-semibold">LOGIN</button>
    </form>
  </div>
  )
}

export default Login