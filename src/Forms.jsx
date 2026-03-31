import { useState } from "react"
export const Form=()=>{
    const[email,setEmail]=useState("");
    const handleSubmit=(e)=>{
        e.preventDefault();
        console.log("submitted",email)
    
    }


return(

    <>
    <form onSubmit={handleSubmit}>
        <input
        type="email"
        name="email"
        placeholder="enter your rmail"
        value={email}
        onChange={(e)=>setEmail(e.target.value)}
        />
        <button  type="submit" className="bg-blue-700 p-4 m-3" 
        >Submit</button>
        
    </form>
    <h3>{email}</h3>
    </>
)
}