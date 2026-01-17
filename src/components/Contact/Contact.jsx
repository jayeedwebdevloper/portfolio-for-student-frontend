import React, { useRef } from "react";
import { FaHeadphones } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { IoLocation } from "react-icons/io5";
import { useQuery } from "react-query";
import toast from "react-hot-toast";
import emailjs from "@emailjs/browser";
import { API } from "../../utils/apiService";

const Contact = () => {
	const form = useRef();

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

	const sendEmail = (e) => {
		const firstName = e.target.firstName.value;
		const lastName = e.target.lastName.value;
		const fullName = firstName + " " + lastName;
		const phone = e.target.userPhone.value;
		const email = e.target.userEmail.value;
		const message = e.target.message.value;

		const UserMessage = {
			userName: fullName,
			userPhone: phone,
			userEmail: email,
			userMessage: message,
		};

		API.message.create(UserMessage)
			.then((data) => {
				console.log(data);
			})
			.catch((error) => {
				console.error("Error sending message:", error);
			});

		e.preventDefault();
		const resetForm = e.target;

		emailjs
			.sendForm(
				"service_gw9brze",
				"template_cf5aecf",
				form.current,
				"kWdXOfyyYaG3FewHm",
			)
			.then(
				(result) => {
					resetForm.reset();
					toast.success("Message Successfully Send");
				},
				(error) => {
					toast.error(error);
				},
			);
	};

	return (
		<>
			{contact.map((sContact) => (
				<section key={sContact._id} className="contact">
					<div className="container">
						<div className="portfolio-title">
							<h2>
								Contact <span>Me</span>
							</h2>
						</div>
						<div className="map-head">
							<section className="mapbox" data-mapbox>
								<figure>
									<iframe src={sContact.contactMapLink}></iframe>
									<span id="contact"></span>
								</figure>
							</section>
						</div>
						<div className="contact-head">
							<div className="contact-left">
								<div className="card-head">
									<div className="contact-card">
										<div className="card-left">
											<FaHeadphones className="icon" />
										</div>

										<div className="card-right">
											<p>
												<a href={`tel:+88${sContact.contactNumberOne}`}>
													+88 {sContact.contactNumberOne}
												</a>
											</p>
											<p>
												<a href={`tel:+88${sContact.contactNumberTwo}`}>
													+88 {sContact.contactNumberTwo}
												</a>
											</p>
										</div>
									</div>

									<div className="contact-card">
										<div className="card-left">
											<MdEmail className="icon" />
										</div>

										<div className="card-right">
											<p>
												<a href={`mailto:${sContact.contactEmailOne}`}>
													{sContact.contactEmailOne}
												</a>
											</p>
											<p>
												<a href={`mailto:${sContact.contactEmailTwo}`}>
													{sContact.contactEmailTwo}
												</a>
											</p>
										</div>
									</div>

									<div className="contact-card">
										<div className="card-left">
											<IoLocation className="icon" />
										</div>

										<div className="card-right">
											<p>{sContact.contactAddress}</p>
										</div>
									</div>
								</div>
							</div>

							<form className="contact-right" ref={form} onSubmit={sendEmail}>
								<div className="name-input">
									<input
										type="text"
										name="firstName"
										placeholder="First Name *"
										required
									/>
									<input
										type="text"
										name="lastName"
										placeholder="Last Name *"
										required
									/>
								</div>
								<div className="name-input address-input">
									<input
										type="email"
										name="userEmail"
										placeholder="Email Address *"
										required
									/>
									<input
										type="number"
										name="userPhone"
										placeholder="Phone Number *"
										required
									/>
								</div>

								<textarea
									name="message"
									id="message"
									placeholder="Message *"
									cols="30"
									rows="10"
									required
								/>

								<button type="submit">Send</button>
							</form>
						</div>
					</div>
				</section>
			))}
		</>
	);
};

export default Contact;
