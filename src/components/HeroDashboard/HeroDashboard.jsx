import React, { useState } from "react";
import { FaCircleXmark } from "react-icons/fa6";
import { FaCloudUploadAlt } from "react-icons/fa";
import { useForm } from "react-hook-form";
import { useQuery } from "react-query";
import Loader from "../Loader/Loader";
import toast from "react-hot-toast";
import { API } from "../../utils/apiService";

const HeroDashboard = () => {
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
		// Validate that a file is selected
		if (!fileName) {
			toast.error("Please upload a photo");
			return;
		}

		setSpinner(true);

		const formData = new FormData();
		formData.append("title", data.title);
		formData.append("name", data.name);
		formData.append("description", data.description);
		formData.append("buttonOne", data.buttonOne);
		formData.append("buttonTwo", data.buttonTwo);
		formData.append("photo", fileName); // Required field

		try {
			const result = await API.hero.create(formData);
			if (result.insertedId) {
				refetch();
				setSpinner(false);
				formNull();
				reset();
				toast.success("Successfully Posted!");
			}
		} catch (error) {
			setSpinner(false);
			console.error("Error details:", error);
			toast.error("Error posting hero data");
		}
	};

	const {
		data: hero = [],
		refetch,
		isLoading,
	} = useQuery({
		queryKey: ["hero"],
		queryFn: async () => {
			const data = await API.hero.getAll();
			return data;
		},
	});

	if (isLoading) {
		return <Loader></Loader>;
	}

	const delateHero = async (id) => {
		setSpinner(true);

		try {
			const data = await API.hero.delete(id);
			if (data.deletedCount > 0) {
				refetch();
				setSpinner(false);
				toast.success("Successfully Deleted!");
			}
		} catch (error) {
			setSpinner(false);
			toast.error("Error deleting hero");
		}
	};

	return (
		<>
			<div className="hero-dashboard">
				<div className="dashboard-title">
					<h3>
						Hero <span>Dashboard</span>
					</h3>
				</div>

				<div className="add-button">
					<button onClick={() => setModal(true)}>Add Hero</button>
				</div>
			</div>

			<div className="table-head">
				<table>
					<thead>
						<tr>
							<th>Image</th>
							<th>Title</th>
							<th>Name</th>
							<th>Description</th>
							<th>Action</th>
						</tr>
					</thead>
					{hero
						.map((sHero) => (
							<>
								<tbody>
									<tr>
										<td>
											<div className="images">
												<img src={API.image.getUrl(sHero.heroPhoto)} alt="" />
											</div>
										</td>
										<td>
											<p>{sHero.heroTitle}</p>
										</td>
										<td>
											<p>{sHero.heroName}</p>
										</td>
										<td>
											<p>{sHero.heroDescription}</p>
										</td>
										<td>
											<button onClick={() => delateHero(sHero._id)}>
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
						<h2>Add Hero Content</h2>
					</div>

					<FaCircleXmark onClick={() => formNull()} className="close-modal" />

					<div className="input-head">
						<label htmlFor="title">Hero Title</label>
						<input
							{...register("title", { required: true })}
							id="title"
							type="text"
							required
						/>

						<label htmlFor="name">Hero Name</label>
						<input
							{...register("name", { required: true })}
							id="name"
							type="name"
							required
						/>

						<label htmlFor="description">Hero Description</label>
						<textarea
							{...register("description", { required: true })}
							id="description"
							type="name"
							required></textarea>

						<label htmlFor="buttonOne">Hero Button - 01</label>
						<input
							{...register("buttonOne", { required: true })}
							id="buttonOne"
							type="name"
							required
						/>

						<label htmlFor="buttonTwo">Hero Button - 02</label>
						<input
							{...register("buttonTwo", { required: true })}
							id="buttonTwo"
							type="name"
							required
						/>

						<label htmlFor="image">Hero Image</label>
						{(!image && (
							<div
								id="input-head"
								onClick={() =>
									document.querySelector("#file-uploader").click()
								}>
								<input
									onChange={({ target: { files } }) => {
										files[0] && setFileName(files[0]);
										if (files) {
											setImage(URL.createObjectURL(files[0]));
										}
									}}
									id="file-uploader"
									type="file"
								/>
								<div className="upload-icon">
									<div className="text">
										<FaCloudUploadAlt className="icon" />
										<p>Upload Image</p>
									</div>
								</div>
							</div>
						)) || (
								<div id="image-head">
									<img src={image} alt="" />

									<FaCircleXmark
										className="close-image"
										onClick={() => findNull()}
									/>
								</div>
							)}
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

export default HeroDashboard;
