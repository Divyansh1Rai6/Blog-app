import React from 'react'
import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import { getUsers, saveUsers, findUser } from '../utils/LocalStorage'
const AuthPage = () => {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [isSignUp, setisSignUp] = useState(false)
  const [username, setusername] = useState("")
  const [firstName, setfirstName] = useState("")
  const [lastName, setlastName] = useState("")
  const [password, setpassword] = useState("")
  const [confirm_password, setconfirm_password] = useState("")
  const [email, setemail] = useState("")

  const handleSignUp = (e) => {
    e.preventDefault()
    if (!username || !password) {
      alert("Please enter username and password")
      return;
    }

    const users = getUsers()
    const userExists = users.find((u) => u.username === username)
    if (userExists) {
      alert("You have already an account")
      return
    }
    saveUsers({ username, password, confirm_password, email })
    setisSignUp(false)
    setusername("")
    setfirstName("")
    setlastName("")
    setpassword("")
    setconfirm_password("")
    setemail("")
  }

  const handleLogin = (e) => {
    e.preventDefault()
    const user = findUser(username, password)
    if (user) {
      login(user)
      navigate("/blogs")
    } else {
      alert("Invalid")
    }
  }

  return (
    <div>
      <div className='flex mt-40 mx-auto'>
       
        {isSignUp ? 
            <form onSubmit={handleSignUp} className='flex flex-col w-full px-10'>
              <h2 className='text-center font-bold text-3xl text-cyan-100 mb-3'>SignUp</h2>
              <input type='text' value={firstName} onChange={(e) => setfirstName(e.target.value)} placeholder='Enter your first name' required className='p-4 placeholder-green-200 text-xl border-2 border-solid rounded-xl border-cyan-100 bg-transparent mb-5 text-cyan-100'></input>
              <input type='text' value={lastName} onChange={(e) => setlastName(e.target.value)} placeholder='Enter your Last name' required className='p-4 placeholder-green-200 text-xl border-2 border-solid rounded-xl border-cyan-100 bg-transparent mb-5 text-cyan-100'></input>
              <input type='text' value={username} onChange={(e) => setusername(e.target.value)} placeholder='Username' required className='p-4 placeholder-green-200 text-xl border-2 border-solid rounded-xl border-cyan-100 bg-transparent mb-5 text-cyan-100'></input>
              <input type='password' value={password} onChange={(e) => setpassword(e.target.value)} placeholder='Password' required className='p-4 placeholder-green-200 text-xl border-2 border-solid rounded-xl border-cyan-100 bg-transparent mb-5 text-cyan-100'></input>
              <input type='password' value={confirm_password} onChange={(e) => setconfirm_password(e.target.value)} placeholder='Confirm Password' required className='p-4 placeholder-green-200 text-xl border-2 border-solid rounded-xl border-cyan-100 bg-transparent mb-5 text-cyan-100'></input>
              <input type='email' value={email} onChange={(e) => setemail(e.target.value)} placeholder='Email' required className='p-4 placeholder-green-200 text-xl border-2 border-solid rounded-xl border-cyan-100 bg-transparent mb-5 text-cyan-100'></input>
              <button onClick={handleSignUp} className='border-none p-4 rounded-xl mt-3 text-xl text-yellow-700 font-bold bg-cyan-100'>Sign-up</button>
            </form>
           : 
          
           <form onSubmit={handleLogin} className='flex flex-col w-full px-10'>
          <h2 className='text-center font-bold text-3xl text-cyan-100 mb-3'>Login</h2>
          <input type='text' value={username} onChange={(e) => setusername(e.target.value)} placeholder='Enter Username' className='p-4 placeholder-green-200 text-xl border-2 border-solid rounded-xl border-cyan-100 bg-transparent mb-5 text-cyan-100'></input>
          <input type='password' value={password} onChange={(e) => setpassword(e.target.value)} placeholder='Enter Password' className='p-4 placeholder-green-200 text-xl border-2 border-solid border-cyan-100 rounded-xl bg-transparent text-cyan-100'></input>
          <button onClick={handleLogin} className='border-none  p-4 rounded-xl mt-5 text-xl text-yellow-700 font-bold bg-cyan-100'>Submit</button>
          <span className='text-cyan-100 text-xl text-center'>Don't have an Account?<button onClick={() => setisSignUp(true)} className='text-yellow-700 text-xl font-bold'>SignUp</button></span>
          
        </form>}
      </div>
    </div>
  )
}

export default AuthPage