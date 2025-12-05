import React from 'react'
import '../App.css'
import logo from '../assets/Frame (14).png'
import search from '../assets/Vector (7).png'
import abc from '../assets/Frame 44.png'
import def from '../assets/Rectangle 2 (1).png'

const Header = () => {
  return (
    <div className='header'>
        <div className='head'>
            <img src={logo} alt="" />
            <p>Home</p>
            <p>Category</p>
            <p>About</p>
            <p>Contact</p>
            <input type="text" className="input"placeholder='Search something here!'/>
            <button className='btn'>Join the community</button>
            <img src={abc} alt="" />
        </div>
        <div className='two'>
            <div>
                <h1 className='h1'>One more friend</h1>
                <h2 className='h2'>Thousands more fun!</h2>
                <p className='p'>Having a pet means you have more joy, a new friend, a happy person who will always be with you to have fun. We have 200+ different pets that can meet your needs!</p>
                <div className='buttons'>
                    <button className='intro'>View Intro</button>
                    <button className='now'>Explore Now</button>
                </div>
            </div>
            
            <div>
                <img src={def} alt="" />
            </div>
        </div>
    </div>
  )
}

export default Header