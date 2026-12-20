
import Card from "./components/Card"
import React from "react"

export default function Home() {
  return (
<>
<h1>Student Id Card</h1>
<div className=" w-56 h-40 pl-3 pt-4 text-blue-400 bg-gray-100 ">
<Card name='TABIQ' rollno={51230} day='monday' age={24} /></div><br />
<h1>Student Id Card</h1>
 <div className=" w-56 h-40 pl-3 pt-4 text-blue-400 bg-gray-100 " > 
  <Card name='salman' rollno={51220} day='monday' age={20} /></div><br />
  <h1>Student Id Card</h1>
  <div className=" w-56 h-40 pl-3 pt-4 text-blue-400 bg-gray-100 " >
     <Card name='saqib' rollno={51240} day='monday'age={18} /></div>
</>

  )

}

