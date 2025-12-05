import React from 'react'
import '../Friends.css'
import back from '../assets/back.png'

const Return = () => {
  return (
    <div className='back'>
        <div className='two'>
            <div className='imgback'>
                <img src={back} alt="" className='image' />
            </div>
            <div className='qwert'>
                <h1 className='h1'>One more friend</h1>
                <h2 className='h2'>Thousands more fun!</h2>
                <p className='p'>Having a pet means you have more joy, a new friend, a happy person who will always be with you to have fun. We have 200+ different pets that can meet your needs!</p>
                <div className='buttons'>
                    <button className='intro'>View Intro</button>
                    <button className='now'>Explore Now</button>
                </div>
            </div>
        </div>
        
    </div>
  )
}

export default Return