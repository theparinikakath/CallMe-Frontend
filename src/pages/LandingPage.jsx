import React, { Component } from 'react';
import "../App.css";
import {Link, useNavigate} from "react-router-dom";

function LandingPage (){
    const router=useNavigate();
        return (
            <div className='LandingPageContainer'>
                <video autoPlay loop muted playsInline className='landing-video'>
                    <source src="/videos/better.mp4" type="video/mp4" />
                </video>
                <div className='landingContent'>
                    <nav>
                        <div className='navHeader'>
                            <Link to="/">
                                <img className='logoStyle' src="/logo.jpg" alt='Logo'/>
                            </Link>
                        </div>
                        <div className='navList'>
                            <p onClick={()=>{
                                router("/lol");
                            }}>Join as Guest</p>
                            <p onClick={()=>{
                                router("/auth");
                            }} >Register</p>
                            <div role='button'>
                                <p onClick={()=>{
                                router("/auth");
                            }}>Login</p>
                            </div>
                        </div>
                    </nav>
                    <div className="LandingMainContainer">
                        <div>
                            <h4>Let’s make every call the <span style={{color:"#FF8C7A"}}>best</span> one yet!</h4>
                            
                            <p>Life is better when you’re just a call away from the ones you <span style={{color:"#FF8C7A"}}>love💖</span></p>
                            <div role='button'>
                                <Link to={"/auth"}>Get Started</Link>
                            </div>
                        </div>
                        <div>
                            <img src='/phone.jpg' alt='phone-image'/>
                        </div>
                    </div>
                </div>
            </div>
        );
    }
export default LandingPage;