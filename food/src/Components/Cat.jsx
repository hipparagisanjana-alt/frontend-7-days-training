import React from 'react'
import "./Cat.css"


const Cat = () => {
  return (
    <div className='heading-style'>

        <div className='public' >
             <img src="https://crystalpng.com/wp-content/uploads/2025/11/Swiggy-Logo.png" alt="" srcset="" className='image'/>
             <input type=""placeholder='search your favourite ,biriyani,cake burger ,pizza,rolls,vadda etc'className='search' />
       
        <div className='options'>
        <p >home</p>
        <p >order</p>
        <p >contact us</p>
        <button className='button'>login</button>
        <button className='button1'>sign in</button>
        </div>
       
            </div>
    </div>
    
    
  )
}

export default Cat