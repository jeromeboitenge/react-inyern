import {useState} from 'react'
 const Count=()=>{
    const [count, setCount]= useState(0)


return(<>
<button 
onClick={()=>{
    setCount(count+1)}
}>count</button>
<h1>{count}</h1>
</>)
}
export default Count

export const Login=()=>{
    const [isLogin,setLogin]=useState(true);

    return(
        <>
        <button onClick={()=>{
            setLogin(!isLogin)
            console.log('clicked',{isLogin})} }>
            login/logout</button>
        <h3> {isLogin}</h3>
        </>
    )
}