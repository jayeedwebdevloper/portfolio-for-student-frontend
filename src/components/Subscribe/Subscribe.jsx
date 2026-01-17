import React from "react";
import { FaFacebookSquare } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { FaTwitterSquare } from "react-icons/fa";
import { FaPinterestSquare } from "react-icons/fa";
import { FaGithubSquare } from "react-icons/fa";
import { useQuery } from "react-query";
import { API } from "../../utils/apiService";

const Subscribe = () => {
    const {
        data: contact = [],
        refetch,
        isLoading,
    } = useQuery({
        queryKey: ["contact"],
        queryFn: async () => {
            const data = await API.contact.getAll();
            return data;
        },
    });

    return (
        <div className="">
            <div className="subscribe">
                <div className="container">
                    <div className="subscribe-head">
                        <div className="subscribe-item">
                            <div className="footer-title">
                                <h2>SUBSCRIBE NOW</h2>
                            </div>

                            <form className="input-box">
                                <input type="text" placeholder="Enter Your Email" required />
                                <button type="submit">Subscribe</button>
                            </form>
                        </div>

                        {/* <div className="subscribe-item">
                            <div className="footer-title">
                                <h2>CONTACT NOW</h2>
                            </div>

                            <ul>
                                {
                                    contact.map(sContact => <li>Call : <a href="">+88 {sContact.contactNumberOne}</a></li>)
                                }
                                {
                                    contact.map(sContact => <li>Email : <a href="">{sContact.contactEmailTwo}</a></li>)
                                }
                            </ul>
                        </div>


                        <div className="subscribe-item">
                            <div className="footer-title">
                                <h2>FOLLOW US</h2>
                            </div>

                            <div className="f-icon-head">
                                <div className="f-icon-box">
                                <FaFacebookSquare className='icon' />
                                </div>

                                <div className="f-icon-box">
                                <FaLinkedin className='icon' />
                                </div>


                                <div className="f-icon-box">
                                <FaTwitterSquare className='icon' />
                                </div>


                                <div className="f-icon-box">
                                <FaPinterestSquare className='icon' />
                                </div>

                                <div className="f-icon-box">
                                <FaGithubSquare className='icon' />
                                </div>
                            </div>
                        </div> */}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Subscribe;
