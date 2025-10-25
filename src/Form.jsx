import React, { useState } from 'react'

function Form() {
    const[modal, setModal]=useState(true)
  return (
    <div>
         {modal && <div className='had'>
    <form>
        <input type="text" placeholder='Ism' onChange={(e)=>{setInpVal(e.target.value)}} />
        <input type="text" placeholder='familya' onChange={(e)=>{setInpVal(e.target.value)}} />
        <input type="number" placeholder='yosh' onChange={(e)=>{setInpVal(e.target.value)}} />
        <button className='btn1'>Add</button>
    </form></div>
    }
    </div>
  )
}

export default Form