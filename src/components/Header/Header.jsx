import React, { useState } from 'react';
import { IoMenu } from "react-icons/io5";
import { MdOutlineHomeWork } from "react-icons/md";
import { Link, NavLink } from 'react-router-dom';
const Header = () => {

    const [nav, setNav] = useState(true);

    const closeMenu = () => {

        setNav(true)
    }

    window.onscroll = () => {

        setNav(true)
    }


    return (
        <div className='header'>
            <div className="container">
                <div className="header-head">

                    <div className="logo">
                        <a href=""><MdOutlineHomeWork className='icon' /><span>Engineer</span></a>
                        <span className='span'>Mahbubur Rahman</span>
                    </div>


                    <div className="sMenu">
                        <div className="sMenuIcon">
                            <IoMenu onClick={() => {setNav(!nav);}} className='icon'/>
                        </div>
                    </div>


                    <div className={nav && 'menu' || 'menu show'}>
                        <ul className={nav && 'menuUl' || 'menuUl show'} >
                            <li><a href="#home" onClick={() => closeMenu()}>Home.</a></li>
                            <li><a href="#about" onClick={() => closeMenu()}>About.</a></li>
                            <li><a href="#portfolio" onClick={() => closeMenu()}>Portfolio.</a></li>
                            <li><a href="#services" onClick={() => closeMenu()}>Services.</a></li>
                            <li><a href="#contact" onClick={() => closeMenu()}>Contact.</a></li>
                        </ul>
                    </div>

                    <div className="button-head">
                        <a href="https://texhunt.org/" target='_blank'><button className='btn-consultant'>Company Website</button></a>
                    </div>


                </div>
            </div>
        </div>
    );
};

export default Header;