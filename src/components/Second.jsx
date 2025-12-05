import React from 'react'
import '../Second.css'
import a from '../assets/Frame 7.png'
import b from '../assets/image 2 (5).png'
import c from '../assets/Frame 7 (1).png'
import d from '../assets/image 2 (6).png'
import e from '../assets/image 2 (7).png'
import f from '../assets/image 2 (8).png'
import g from '../assets/image 2 (9).png'
import h from '../assets/image 2 (10).png'
import logo1 from '../assets/Frame 34.png'
import logo2 from '../assets/Frame 35.png'
import logo3 from '../assets/Frame 36.png'
import logo4 from '../assets/Frame 41.png'
import logo5 from '../assets/Frame 37.png'
import logo6 from '../assets/Frame 38.png'
import logo7 from '../assets/Frame 39.png'

const Second = () => {
  return (
    <div>
        <p className='new'>Hard to choose right products for your pets?</p>
        <div className='ab'>
            <div><h1 className='color'>Our Products</h1></div>
            <div><button className='more'>View more</button></div>
        </div>
        <div className='pet'>
        <div className='group1'>
            <img src={a} alt="" className='img' />
            <p>Reflex Plus Adult Cat Food Salmon</p>
            <p>Product: Dog food Size: 385gm</p>
            <p><b>140.000 VND</b></p>
            <p className='block'>Free Toy & Free Shaker</p>
        </div>
        <div className='group1'>
            <img src={b} alt="" className='img' />
            <p>Reflex Plus Adult Cat Food Salmon</p>
            <p>Product: Cat food Size: 1.5kg</p>
            <p><b>165.000 VND</b></p>
            <p className='block'>Free Toy & Free Shaker</p>
        </div>
        <div className='group1'>
            <img src={c} alt="" className='img' />
            <p>Cat scratching ball toy kitten sisal rope ball</p>
            <p>Product: Toy</p>
            <p><b>1.100.000 VND</b></p>
            <p className='block'>Free Cat Food</p>
        </div>
        <div className='group1'>
            <img src={d} alt="" className='img' />
            <p>Cute Pet Cat Warm Nest</p>
            <p>Product: Toy</p>
            <p><b>410.000 VND</b></p>
            <p className='block'>Free Cat Food</p>
        </div>
        <div className='group1'>
            <img src={e} alt="" className='img' />
            <p>NaturVet Dogs - Omega-Gold Plus Salmon Oil</p>
            <p>Product: Dog food Size: 385gm</p>
            <p><b>350.000 VND</b></p>
            <p className='block'>Free Toy & Free Shaker</p>
        </div>
        <div className='group1'>
            <img src={f} alt="" className='img' />
            <p>Costumes Fashion Pet Clother Cowboy Rider</p>
            <p>Product: Costume Size: 1.5kg</p>
            <p><b>500.000 VND</b></p>
            <p className='block'>Free Toy & Free Shaker</p>
        </div>
        <div className='group1'>
            <img src={g} alt="" className='img' />
            <p>Costumes Chicken Drumsti ck Headband</p>
            <p>Product: Costume</p>
            <p><b>400.000 VND</b></p>
            <p className='block'>Free Cat Food</p>
        </div>
        <div className='group1'>
            <img src={h} alt="" className='img' />
            <p>Plush Pet Toy</p>
            <p>Product: Toy</p>
            <p><b>250.000 VND</b></p>
            <p className='block'>Free Toy & Free Shaker</p>
        </div>
        </div>
        <div className='abc'>
            <div className='text'><h3>Proud to be part of <span className='seller'>Pet Sellers</span></h3></div>
            <div><button className='all'>View all our sellers</button></div>
        </div>
        <div className='images'>
            <div><img src={logo1} alt="" /></div>
            <div><img src={logo2} alt="" /></div>
            <div><img src={logo3} alt="" /></div>
            <div><img src={logo4} alt="" /></div>
            <div><img src={logo5} alt="" /></div>
            <div><img src={logo6} alt="" /></div>
            <div><img src={logo7} alt="" /></div>
        </div>
    </div>
    
  )
}

export default Second