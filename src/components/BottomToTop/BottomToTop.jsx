import React from 'react';
import { BiSolidArrowToTop } from "react-icons/bi";

const BottomToTop = () => {


    let caleScrollValue = () => {

        let scrollProgress = document.getElementById('progress');
        let pasition = document.documentElement.scrollTop;
        let calcHight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        let scrollValue = Math.round((pasition * 100) / calcHight);
        
    
        if (pasition > 100) {
            
            scrollProgress.style.display = "grid";
        }else{
    
            scrollProgress.style.display = "none";
        }
        scrollProgress.addEventListener('click', () => {
    
            document.documentElement.scrollTop = 0;
        });
    
        scrollProgress.style.background = `conic-gradient(  #ec5b53 ${scrollValue}%, #ddd ${scrollValue}%)`;
    };
    
    window.onscroll = caleScrollValue;
    window.onload = caleScrollValue;




    return (
        <div>
            <div id="progress">
                <span id="progress-value"><BiSolidArrowToTop className='icon'/></span>
            </div>
        </div>
    );
};

export default BottomToTop;