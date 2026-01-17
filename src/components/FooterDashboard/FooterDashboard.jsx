import React, { useState } from "react";
import { FaCircleXmark } from "react-icons/fa6";
import { FaCloudUploadAlt } from "react-icons/fa";
import { useForm } from "react-hook-form";
import { useQuery } from "react-query";
import Loader from "../Loader/Loader";
import toast from "react-hot-toast";
import { API } from "../../utils/apiService";

const FooterDashboard = () => {
	const [modal, setModal] = useState(false);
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

		const socialLink = {
			footerFacebookLink: data.facebook,
			footerInstagramLink: data.instagram,
			footerLinkedinLink: data.linkedin,
			footerTwitterLink: data.twitter,
			footerPinterestLink: data.pintarest,
		};

		try {
			const result = await API.footer.create(socialLink);
			if (result.insertedId) {
				refetch();
				setSpinner(false);
				formNull();
				reset();
				toast.success("Successfully Posted!");
			}
		} catch (error) {
			setSpinner(false);
			toast.error("Error posting footer data");
		}
	};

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

	if (isLoading) {
		return <Loader></Loader>;
	}

	const delateFooter = async (id) => {
		setSpinner(true);

		try {
			const data = await API.footer.delete(id);
			if (data.deletedCount > 0) {
				refetch();
				setSpinner(false);
				toast.success("Successfully Deleted!");
			}
		} catch (error) {
			setSpinner(false);
			toast.error("Error deleting footer");
		}
	};

	return (
		<>
			<div className="hero-dashboard">
				<div className="dashboard-title">
					<h3>
						Footer <span>Dashboard</span>
					</h3>
				</div>

				<div className="add-button">
					<button onClick={() => setModal(true)}>Add Footer Info</button>
				</div>
			</div>

			<div className="table-head">
				<table>
					<thead>
						<tr>
							<th>Facebook | Instagram</th>
							<th>Linkedin | Twitter</th>
							<th>Action</th>
						</tr>
					</thead>

					{footer
						.map((sFooter) => (
							<>
								<tbody>
									<tr>
										<td>
											<p>{sFooter.facebookLink}</p>
											<p>{sFooter.instagramLink}</p>
										</td>
										<td>
											<p>{sFooter.linkedinLink}</p>
											<p>{sFooter.twitterLink}</p>
										</td>
										<td>
											<button onClick={() => delateFooter(sFooter._id)}>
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
						<h2>Add Footer Content</h2>
					</div>

					<FaCircleXmark onClick={() => formNull()} className="close-modal" />

					<div className="input-head">
						<label htmlFor="facebook">Facebook Link</label>
						<input
							{...register("facebook", { required: true })}
							id="facebook"
							type="text"
						/>

						<label htmlFor="instagram">Instagram Link</label>
						<input
							{...register("instagram", { required: true })}
							id="instagram"
							type="name"
						/>

						<label htmlFor="linkedin">Linkedin Link</label>
						<input
							{...register("linkedin", { required: true })}
							id="linkedin"
							type="name"
						/>

						<label htmlFor="twitter">Twitter Link</label>
						<input
							{...register("twitter", { required: true })}
							id="twitter"
							type="name"
						/>

						<label htmlFor="pintarest">Pinterest Link</label>
						<input
							{...register("pintarest", { required: true })}
							id="pintarest"
							type="name"
						/>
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

export default FooterDashboard;
