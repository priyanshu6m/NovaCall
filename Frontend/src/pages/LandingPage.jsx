import React from 'react'
import '../App.css'
import { Link } from 'react-router-dom'

export default function LandingPage() {
  return (
    <div className='landingPageContainer'>
      <nav>
        <div className='navHeader'>
            <h2><span>Nova</span>Call</h2>
        </div>
        <div className='navlist'>
            <a href="">Join as Guest</a>
            <a href="">Register</a>
            <button>Login</button>
        </div>
      </nav>
      <div className="landingMainContainer">
        <div className='content'>
            <div className='note'>
                <h5>
                    <span style={{"color": "#9678EB", "fontSize": "1.8rem", "padding-bottom": "3px"}}>•</span>&nbsp; Stay Connected, Anywhere
                </h5>
            </div>
            <h1><span style={{"color": "#9678EB",}}>Connect</span> with your Loved Ones</h1>
            <p>High-quality video calls for you and<br></br> your loved ones. Simple, secure and reliable.</p>
            <div className='btnn' role='button'>
                <Link className='btn getStarted' to={"/home"}>Get Started</Link>
                {/* <button className='getStarted btn'>Get Started </button> */}
                <Link className='HowItWorks btn'>How it Works</Link>
            </div>
        </div>
        <div className='image'>
            <img src="/public/mobile1.png" alt="" />
        </div>
      </div>
    </div>
  )
}

