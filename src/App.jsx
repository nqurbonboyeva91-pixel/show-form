import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Form from './Form'

function App() {
  const [ism, setIsm] = useState([
    {ism: 'Rayhona', familya: 'Rimboyeva', yosh:15},
    {ism: 'Zuhra', familya: 'Zaripova', yosh:15},
    {ism: 'Zarina', familya: 'Zaribboyeva', yosh:16},
    {ism: 'Umarbek', familya: 'Rimboyev', yosh:12},
  ])
  const[form,setForm]= useState(false)

  const boot = ()=>{
    setForm(true)
  }
 
  function deleteIsm(ins){
    const filterUser = ism.filter((item,i)=>{
      return i !== ins
    })
    setIsm(filterUser)
  }

  return (
    <>
      <div className='cent'>
        <button className='btn' onClick={()=>boot()}>Show Form</button>

      {form && <Form />}

      </div>
      <h1>Logo</h1>
    {ism.map((item,index)=>{
      return(

        <div key={index} className='card'>
          <h1>{item.familya}</h1>
          <h1>{item.ism}</h1>
          <h1>{item.yosh}</h1>
          <button className='sss' onClick={()=>{deleteIsm(index)}}>Delete</button>
        </div>
      )

    })}
    </>
  )
}

export default App
