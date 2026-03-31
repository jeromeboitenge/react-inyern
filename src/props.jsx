export const DisplayName=({name,age,level})=>{
    return(
    <><h className="">Hi Mr {name}</h>
    <h3 className="bg-blue-500 p-5" > age:{age}</h3>
    <h3 className="text-4xl bg-blue-500 text-white p-3"> level:{level}</h3>

</>
        
    )

}
// const Display=()=>{
//     return(
//         <>
      
//         <DisplayName name="AIMe" age="23" level="level 5"/>

//         </>
//     )
// }
// export default DisplayName