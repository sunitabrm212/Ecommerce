import React from 'react';
import { Link } from "react-router-dom";
import './NavBar.css';
import logo from "../Assets/logo.png";
import cart from "../Assets/cart_icon.png";
import { useState } from "react";

const NavBar = () => {

    const [menu, setMenu] = useState("shop");

    const handleMenu = (update) => {
        setMenu(update);
    }

    return(
        <>
            <div className="navbar">
                <div className="nav-logo">
                    <img src = {logo} alt = "logo"/>
                    <p>SHOPPER</p>
                </div>
                <ul className="nav-menu">
                    <li onClick = {() => handleMenu("shop")} className = {menu === "shop" && "active"}><Link to = "/" style = {{textDecoration : "none", color: "#626262"}}>Shop</Link></li>
                    <li onClick = {() => handleMenu("men")} className = {menu  === "men" && "active"}><Link to = "/men" style = {{textDecoration : "none", color: "#626262"}}>Men</Link></li>
                    <li onClick = {() => handleMenu("women")} className = {menu  === "women" && "active"}><Link to = "/women" style = {{textDecoration : "none", color: "#626262"}}>Women</Link></li>
                    <li onClick = {() => handleMenu("kids")} className = {menu  === "kids" && "active"}><Link to = "/kids" style = {{textDecoration : "none", color: "#626262"}}>Kids</Link></li>
                </ul>
                <div className="nav-login-cart">
                    <Link to = "/login"><button>Login</button></Link>
                    <Link to = "/cart"><img src = {cart} alt="cart-icon" /></Link>
                    <div className="nav-cart-count">0</div>
                </div>
            </div>
        </>
    )
}

export default NavBar;