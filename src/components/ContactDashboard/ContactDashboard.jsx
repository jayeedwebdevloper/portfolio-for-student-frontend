import React, { useState } from "react";
import { FaCircleXmark } from "react-icons/fa6";
import { FaCloudUploadAlt } from "react-icons/fa";
import { useForm } from "react-hook-form";
import { useQuery } from "react-query";
import Loader from "../Loader/Loader";
import toast from "react-hot-toast";
import { API } from "../../utils/apiService";

const ContactDashboard = () => {
	const [modal, setModal] = useState(false);
	const [image, setImage] = useState(null);
	const [fileName, setFileName] = useState(null);
	const [serverImage, setserverImage] = useState(null);
	const [isSpinner, setSpinner] = useState(false);

	const {
		register,
		handleSubmit,
		reset,
		formState: { errors },
	} = useForm();

	const findNull = () => {
		setImage(null);
		setserverImage(null);
	};

	const formNull = () => {
		setModal(false);
		setImage(null);
		setserverImage(null);
		const form = document.getElementById("modal-head");
		form.reset();
	};

	const postData = async (data) => {
		setSpinner(true);

		const contactData = {
			contactNumberOne: data.numberOne,
			contactNumberTwo: data.numberTwo,
			contactEmailOne: data.emailOne,
			contactEmailTwo: data.emailTwo,
			contactAddress: data.address,
			contactMapLink: data.mapLink,
		};

		try {
			const result = await API.contact.create(contactData);
			if (result.insertedId) {
				refetch();
				setSpinner(false);
				formNull();
				reset();
				toast.success("Successfully Posted!");
			}
		} catch (error) {
			setSpinner(false);
			toast.error("Error posting contact data");
		}
	};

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
		return <Loader></Loader>;
	}

	const delateContact = async (id) => {
		setSpinner(true);

		try {
			const data = await API.contact.delete(id);
			if (data.deletedCount > 0) {
				refetch();
				setSpinner(false);
				toast.success("Successfully Deleted!");
			}
		} catch (error) {
			setSpinner(false);
			toast.error("Error deleting contact");
		}
	};

	return (
		<>
			<div className="hero-dashboard">
				<div className="dashboard-title">
					<h3>
						Contact <span>Dashboard</span>
					</h3>
				</div>

				<div className="add-button">
					<button onClick={() => setModal(true)}>Add Contact</button>
				</div>
			</div>

			<div className="table-head">
				<table>
					<thead>
						<tr>
							<th>Number</th>
							<th>Email</th>
							<th>Address</th>
							<th>Action</th>
						</tr>
					</thead>
					{contact
						.map((sContact) => (
							<>
								<tbody>
									<tr>
										<td>
											<p>
												+88{sContact.contactNumberOne} | +88
												{sContact.contactNumberTwo}
											</p>
										</td>
										<td>
											<p>
												{sContact.contactEmailOne} | {sContact.contactEmailTwo}
											</p>
										</td>
										<td>
											<p>{sContact.contactAddress}</p>
										</td>
										<td>
											<button onClick={() => delateContact(sContact._id)}>
												Delate
											</button>
										</td>
									</tr>
								</tbody>
							</>
						))
						.reverse()}
				</table>
			</div>

			<div className={(modal && "modal show") || "modal"}>
				<form
					onSubmit={handleSubmit(postData)}
					id="modal-head"
					className="modal-head">
					<div className="modal-header">
						<h2>Add Contact Details</h2>
					</div>

					<FaCircleXmark onClick={() => formNull()} className="close-modal" />

					<div className="input-head">
						<label htmlFor="emailOne">Email - 02</label>
						<input
							{...register("emailOne", { required: true })}
							id="emailOne"
							type="email"
							required
						/>

						<label htmlFor="emailTwo">Email - 02</label>
						<input
							{...register("emailTwo", { required: true })}
							id="emailTwo"
							type="email"
							required
						/>

						<label htmlFor="numberOne">Number - 01</label>
						<input
							{...register("numberOne", { required: true })}
							id="numberOne"
							type="number"
							required
							min={0}
						/>

						<label htmlFor="numberTwo">Number - 02</label>
						<input
							{...register("numberTwo", { required: true })}
							id="numberTwo"
							type="number"
							required
							min={0}
						/>

						<label htmlFor="mapLink">Map Link</label>
						<input
							{...register("mapLink", { required: true })}
							id="mapLink"
							type="text"
							required
						/>

						<label htmlFor="address">Contact Address</label>
						<textarea
							{...register("address", { required: true })}
							id="address"
							type="text"
							required></textarea>
					</div>

					<div className="post-button">
						<button type="submit">Post</button>
					</div>
				</form>
			</div>

			<div className={(isSpinner && "spinner-head show") || "spinner-head"}>
				<div className="spinner-text">
					<span className="loader"></span>
					<p className="">Please Wait ..</p>
				</div>
			</div>
		</>
	);
};

export default ContactDashboard;
