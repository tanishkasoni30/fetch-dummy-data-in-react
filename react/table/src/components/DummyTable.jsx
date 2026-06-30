import React, { useEffect, useState } from 'react'

const DummyTable = () => {
  const [data,setData]= useState([])


useEffect(()=>{
  getData();
},[])

  const getData =async ()=>{
    try{
const res = await fetch("https://jsonplaceholder.typicode.com/users")
const data = await res.json();
setData(data);

    } 
    catch(error){
      console.log(error)
    }

  }
  return (
    <div>
      <table cellPadding="7" border = "2">
  <thead>
    <tr>
      <th >Id</th>
      <th>name</th>
      <th >email</th>
      <th>address</th>
    </tr>
  </thead>
  <tbody>
    {data.map((users)=>(
    <tr key = {users.id}>
       <th >{users.id}</th>
      <th >{users.name}</th>
      <td>{users.email}</td>
      <td>{users.address.city}</td>
      
    </tr>

    ))}
 
  </tbody>
</table>
    </div>
  )
}

export default DummyTable
