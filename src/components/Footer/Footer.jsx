import React, { useState } from "react";
import { FaFacebookSquare } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { FaTwitterSquare } from "react-icons/fa";
import { FaPinterestSquare } from "react-icons/fa";
import { FaHome } from "react-icons/fa";
import { FaPhoneSquareAlt } from "react-icons/fa";
import { FaEnvelope } from "react-icons/fa";
import { FaChevronRight } from "react-icons/fa";
import { FaRegUser } from "react-icons/fa";
import { useQuery } from "react-query";
import { Link } from "react-router-dom";
import { FaInstagramSquare } from "react-icons/fa";
import { useForm } from "react-hook-form";
import { FaCircleXmark } from "react-icons/fa6";
import { API } from "../../utils/apiService";

const Footer = () => {
	const [modal, setModal] = useState(false);
	const [modalData, setModalData] = useState(null);

	const openModal = (data) => {
		setModalData(data);
		setModal(true);
	};

	const { data: portfolio = [] } = useQuery({
		queryKey: ["portfolio"],
		queryFn: async () => {
			const data = await API.portfolio.getAll();
			return data;
		},
	});

	const {
		register,
		handleSubmit,
		reset,
		formState: { errors },
	} = useForm();

	const {
		data: footer = [],
		refetch,
		isLoading,
	} = useQuery({
		queryKey: ["footer"],
		queryFn: async () => {
			const data = await API.footer.getAll();
			return data;
		},
	});

	const { data: contact = [] } = useQuery({
		queryKey: ["contact"],
		queryFn: async () => {
			const data = await API.contact.getAll();
			return data;
		},
	});

	const { data: hero = [] } = useQuery({
		queryKey: ["hero"],
		queryFn: async () => {
			const data = await API.hero.getAll();
			return data;
		},
	});

	if (isLoading) {
		return (
			<>
				<div className="spinner-head show">
					<div className="spinner-text">
						<span className="loader"></span>
						<p className="">Please Wait ..</p>
					</div>
				</div>
			</>
		);
	}

	return (
		<>
			{footer.map((sFooter) => (
				<div key={sFooter._id} className="footer">
					<div className="container">
						<div className="footer-top-head">
							<div className="footer-top-item">
								<div className="footer-title">
									<h2>ABOUT US</h2>
								</div>

								{hero.map((sHero) => (
									<div key={sHero._id} className="footer-des">
										<p>{sHero.heroDescription}</p>
									</div>
								))}

								<div className="footer-icon">
									{sFooter.facebookLink && (
										<a href={sFooter.facebookLink} target="_blank">
											<FaFacebookSquare className="icon" />
										</a>
									)}

									{sFooter.instagramLink && (
										<a href={sFooter.instagramLink} target="_blank">
											<FaInstagramSquare className="icon" />
										</a>
									)}

									{sFooter.linkedinLink && (
										<a href={sFooter.linkedinLink} target="_blank">
											<FaLinkedin className="icon" />
										</a>
									)}

									{sFooter.twitterLink && (
										<a href={sFooter.twitterLink} target="_blank">
											<FaTwitterSquare className="icon" />
										</a>
									)}

									{sFooter.pintarestLink && (
										<a href={sFooter.pintarestLink} target="_blank">
											<FaPinterestSquare className="icon" />
										</a>
									)}
								</div>
							</div>

							<div className="footer-top-item cc-none">
								<div className="footer-title">
									<h2>CONTACT US</h2>
								</div>

								<div className="text-head">
									<FaHome className="icon" />
									<div className="text">
										{contact.map((sContact) => (
											<a key={sContact._id}>{sContact.contactAddress}</a>
										))}
									</div>
								</div>

								<div className="text-head">
									<FaPhoneSquareAlt className="icon" />
									<div className="text">
										{contact.map((sContact) => (
											<a
												key={sContact._id}
												href={`tel:+88${sContact.contactNumberOne}`}>
												+88 {sContact.contactNumberOne}
											</a>
										))}

										{contact.map((sContact) => (
											<a
												key={sContact._id}
												href={`tel:+88${sContact.contactNumberTwo}`}>
												+88 {sContact.contactNumberTwo}
											</a>
										))}
									</div>
								</div>

								<div className="text-head">
									<FaEnvelope className="icon" />
									<div className="text">
										{contact.map((sContact) => (
											<a
												key={sContact._id}
												href={`mailto:${sContact.contactEmailOne}`}>
												{sContact.contactEmailOne}
											</a>
										))}
										{contact.map((sContact) => (
											<a
												key={sContact._id}
												href={`mailto:${sContact.contactEmailTwo}`}>
												{sContact.contactEmailTwo}
											</a>
										))}
									</div>
								</div>
							</div>

							<div className="footer-top-item link">
								<div className="footer-title">
									<h2>USEFUL LINKS</h2>
								</div>
								<ul className="footer-menu">
									<li>
										<a href="#home">
											<FaChevronRight className="icon" /> Home
										</a>
									</li>
									<li>
										<a href="#about">
											<FaChevronRight className="icon" /> About
										</a>
									</li>
									<li>
										<a href="#services">
											<FaChevronRight className="icon" /> Services
										</a>
									</li>
									<li>
										<a href="#portfolio">
											<FaChevronRight className="icon" /> Portfolio
										</a>
									</li>
									<li>
										<a href="#contact">
											<FaChevronRight className="icon" /> Contact
										</a>
									</li>
								</ul>
							</div>
							<div className="footer-top-item">
								<div className="footer-title">
									<h2>RECENT Work</h2>
								</div>

								{portfolio
									.map((sPortfolio) => (
										<div
											key={sPortfolio._id}
											className="post-box"
											onClick={() => openModal(sPortfolio)}>
											<div className="post-image">
												<img src={sPortfolio.portfolioPhoto} alt="post" />
											</div>

											<div className="post-content">
												<div className="post-title">
													<h5>{sPortfolio.portfolioTitle}</h5>
												</div>
												<div className="post-des">
													<FaRegUser className="icon" />
													<p>By Admin</p>
												</div>
											</div>
										</div>
									))
									.reverse()
									.slice(0, 2)}
							</div>
						</div>
					</div>

					<div className="footer-bottom">
						<div className="container">
							<div className="footer-bottom-head">
								<div className="footer-bottom-item">
									<p>
										© Copyright 2023.{" "}
										<a href="https://web.facebook.com/SohodebDasShuvo" target="_blank">
											<span>Eng. Mahbubur Rahman</span>
										</a>{" "}
										| All rights reserved |
									</p>
								</div>
								<div className="footer-bottom-item">
									<ul>
										<li>
											<Link to="privacy-policy" onClick={() => window.scrollTo(0, 0)}>Privacy & Policy</Link>
										</li>
										<li>
											<a href="#contact">Support</a>
										</li>
									</ul>
								</div>
							</div>
						</div>
					</div>

					<div className="f-footer">
						<div className="container">
							<div className="f-footer-head">
								<div className="f-footer-item">
									<div className="footer-title">
										<h2>SUBSCRIBE NOW</h2>
									</div>

									<form className="input-box">
										<input
											type="email"
											placeholder="Enter Your Email"
											required
										/>
										<button type="submit">Subscribe</button>
									</form>
								</div>

								<div className="f-footer-item">
									<div className="footer-title">
										<h2>CONTACT NOW</h2>
									</div>

									<ul>
										{contact.map((sContact) => (
											<li key={sContact._id}>
												Call :{" "}
												<a href={`tel:+88${sContact.contactNumberOne}`}>
													+88 {sContact.contactNumberOne}
												</a>
											</li>
										))}
										{contact.map((sContact) => (
											<li key={sContact._id}>
												Email :{" "}
												<a href={`mailto:${sContact.contactEmailTwo}`}>
													{sContact.contactEmailTwo}
												</a>
											</li>
										))}
									</ul>
								</div>

								<div className="f-footer-item">
									<div className="footer-title">
										<h2>FOLLOW US</h2>
									</div>

									<div className="f-icon-head">
										{sFooter.facebookLink && (
											<a
												href={sFooter.facebookLink}
												target="_blank"
												className="f-icon-box">
												<FaFacebookSquare className="icon" />
											</a>
										)}

										{sFooter.instagramLink && (
											<a
												href={sFooter.instagramLink}
												target="_blank"
												className="f-icon-box">
												<FaInstagramSquare className="icon" />
											</a>
										)}

										{sFooter.linkedinLink && (
											<a
												href={sFooter.linkedinLink}
												target="_blank"
												className="f-icon-box">
												<FaLinkedin className="icon" />
											</a>
										)}

										{sFooter.twitterLink && (
											<a
												href={sFooter.twitterLink}
												target="_blank"
												className="f-icon-box">
												<FaTwitterSquare className="icon" />
											</a>
										)}

										{sFooter.pintarestLink && (
											<a
												href={sFooter.pintarestLink}
												target="_blank"
												className="f-icon-box">
												<FaPinterestSquare className="icon" />
											</a>
										)}
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			))}

			<div className={(modal && "modal show") || "modal"}>
				<div className="modal-head showModal">
					<FaCircleXmark
						onClick={() => setModal(false)}
						className="close-modal"
					/>
					<div className="modal-header">
						<h2>{modalData?.portfolioTitle}</h2>
					</div>

					<div className="input-head">
						<div id="image-head">
							<img src={modalData?.portfolioPhoto} alt="" />
						</div>
						<p className="show-service">
							<b>Description : </b>
							{modalData?.portfolioDescription}
						</p>
					</div>
				</div>
			</div>
		</>
	);
};

export default Footer;
