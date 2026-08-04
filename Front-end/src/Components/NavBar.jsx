import React, { createContext } from 'react'
import logo from '../Assets/Frontend_Assets/pehnava.png'
import cart_icon from '../Assets/Frontend_Assets/cart_icon.png'
import '../Components/NavBar.css'
 import { Navigate, NavLink } from 'react-router-dom'

const NavBar = () => {
  return (
    <div className='navbar'>
        <nav>
            <div className='Nav-logo'>
                <img src={logo} alt="" />
            </div>
            <ul className='shop'>
                <li>
                    <NavLink to="/">
                      {({ isActive }) => (
                        <>
                          Shop
                          {isActive}
                        </>
                      )}
                    </NavLink>
                </li>
                  
                <li>
                    <NavLink to="/men">
                      {({ isActive }) => (
                        <>
                          Men
                          {isActive}
                        </>
                      )}
                    </NavLink>
                </li>
                  
                <li>
                    <NavLink to="/women">
                      {({ isActive }) => (
                        <>
                          Women
                          {isActive}
                        </>
                      )}
                    </NavLink>
                </li>
                  
                <li>
                    <NavLink to="/kids">
                      {({ isActive }) => (
                        <>
                          Kids
                          {isActive}
                        </>
                      )}
                    </NavLink>
                </li>
            </ul>
            <div className='login-cart'>
                <NavLink to="/login"><button>Login</button></NavLink>
                <NavLink to={"/cart"}><img src={cart_icon} alt="" /></NavLink>
                <div className='cart-count'>0</div>
            </div>
        </nav>
        <div className='line'></div>
       
    </div>
    
  )
}

export default NavBar