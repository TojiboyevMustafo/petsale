import React from 'react'
import '../Friends.css'
import pet from '../assets/dogs.png'
import dog1 from '../assets/dog1.png'
import brown from '../assets/image 3 (1).png'
import dog2 from '../assets/image 4 (1).png'
import dog3 from '../assets/image 5 (2).png'
import dog4 from '../assets/image 6.png'
import dog5 from '../assets/image 7.png'
import dog6 from '../assets/image 8 (1).png'

const Friends = () => {
  return (
    <div className='pet'>
        <div className='home'>
            <div className='group'>
                <img src={pet} alt="Dogs" className='img' />
                <p>MO231 - Pomeranian White</p>
                <p>Gene:Male Age: 02month</p>
                <p><b>6.900.000 VND</b></p>
            </div>
        </div>
        <div className='home'>
            <div className='group'>
                <img src={dog1} alt="Dogs" className='img' />
                <p>MO502 - Poodle Tiny Yellow</p>
                <p>Gene:Female Age: 02month</p>
                <p><b>3.900.000 VND</b></p>
            </div>
        </div>
        <div className='home'>
            <div className='group'>
                <img src={brown} alt="Dogs" className='img' />
                <p>MO102 - Poodle Tiny Sepia</p>
                <p>Gene:Male Age: 02month</p>
                <p><b>4.000.000 VND</b></p>
            </div>
        </div>
        <div className='home'>
            <div className='group'>
                <img src={dog2} alt="Dogs" className='img' />
                <p>MO512 - Alaskan Malamute Grey</p>
                <p>Gene:Male Age: 02month</p>
                <p><b>8.900.000 VND</b></p>
            </div>
        </div>
        <div className='home'>
            <div className='group'>
                <img src={dog3} alt="Dogs" className='img' />
                <p>MO231 - Pembroke Corgi Cream</p>
                <p>Gene:Male Age: 02month</p>
                <p><b>7.900.000 VND</b></p>
            </div>
        </div>
        <div className='home'>
            <div className='group'>
                <img src={dog4} alt="Dogs" className='img' />
                <p>MO502 - Pembroke Corgi Tricolor</p>
                <p>Gene:Female Age: 02month</p>
                <p><b>9.000.000 VND</b></p>
            </div>
        </div>
        <div className='home'>
            <div className='group'>
                <img src={dog5} alt="Dogs" className='img' />
                <p>MO231 - Pomeranian White</p>
                <p>Gene:Female Age: 02month</p>
                <p><b>6.500.000 VND</b></p>
            </div>
        </div>
        <div className='home'>
            <div className='group'>
                <img src={dog6} alt="Dogs" className='img' />
                <p>MO512 - Poodle Tiny Dairy Cow</p>
                <p>Gene:Male Age: 02month</p>
                <p><b>5.000.000 VND</b></p>
            </div>
        </div>
    </div>
  )
}

export default Friends