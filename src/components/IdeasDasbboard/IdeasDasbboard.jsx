import React, { useState } from "react";
import { FaCircleXmark } from "react-icons/fa6";
import { FaCloudUploadAlt } from "react-icons/fa";
import { useForm } from "react-hook-form";
import { useQuery } from "react-query";
import Loader from "../Loader/Loader";
import toast from "react-hot-toast";
import { API } from "../../utils/apiService";

const IdeasDasbboard = () => {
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

	const {
		data: ideas = [],
		refetch,
		isLoading,
	} = useQuery({
		queryKey: ["ideas"],
		queryFn: async () => {
			const data = await API.ideas.getAll();
			return data;
		},
	});

	const postData = async (data) => {
		// Validate that a file is selected
		if (!fileName) {
			toast.error("Please upload a photo");
			return;
		}

		setSpinner(true);

		const formData = new FormData();
		formData.append("title", data.title);
		formData.append("description", data.description);
		formData.append("ideaOneTitle", data.ideaOneTitle);
		formData.append("ideaOneDescription", data.ideaOneDescription);
		formData.append("ideaTwoTitle", data.ideaTwoTitle);
		formData.append("ideaTwoDescription", data.ideaTwoDescription);
		formData.append("ideaThreeTitle", data.ideaThreeTitle);
		formData.append("ideaThreeDescription", data.ideaThreeDescription);
		formData.append("ideaFourTitle", data.ideaFourTitle);
		formData.append("ideaFourDescription", data.ideaFourDescription);
		formData.append("photo", fileName); // Required field

		try {
			const result = await API.ideas.create(formData);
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
			toast.error("Error posting idea data");
		}
	};

	if (isLoading) {
		return <Loader></Loader>;
	}

	const delateIdea = async (id) => {
		setSpinner(true);

		try {
			const data = await API.ideas.delete(id);
			if (data.deletedCount > 0) {
				refetch();
				setSpinner(false);
				toast.success("Successfully Deleted!");
			}
		} catch (error) {
			setSpinner(false);
			toast.error("Error deleting idea");
		}
	};

	return (
		<>
			<div className="hero-dashboard">
				<div className="dashboard-title">
					<h3>
						Ideas <span>Dashboard</span>
					</h3>
				</div>

				<div className="add-button">
					<button onClick={() => setModal(true)}>Add Ideas</button>
				</div>
			</div>

			{ideas.map((sIdea) => (
				<div className="table-head">
					<table>
						<thead>
							<tr>
								<th>Cover</th>
								<th>Title</th>
								<th>Description</th>
								<th>Action</th>
							</tr>
						</thead>

						<tbody>
							<tr>
								<td>
									<div className="images">
										<img src={API.image.getUrl(sIdea.ideaPhoto)} alt="" />
									</div>
								</td>
								<td>
									<p>{sIdea.ideaTitle}</p>
								</td>
								<td>
									<p>{sIdea.ideaDescription}</p>
								</td>
								<td>
									<button onClick={() => delateIdea(sIdea._id)}>Delate</button>
								</td>
							</tr>
						</tbody>
					</table>
				</div>
			))}

			<div className={(modal && "modal show") || "modal"}>
				<form
					onSubmit={handleSubmit(postData)}
					id="modal-head"
					className="modal-head">
					<div className="modal-header">
						<h2>Add Ideas</h2>
					</div>

					<FaCircleXmark onClick={() => formNull()} className="close-modal" />

					<div className="input-head">
						<label htmlFor="title">Ideas Title</label>
						<input
							{...register("title", { required: true })}
							id="title"
							type="text"
							required
						/>

						<label htmlFor="description">Ideas Description</label>
						<textarea
							{...register("description", { required: true })}
							id="description"
							type="name"
							required></textarea>

						<label htmlFor="image">Ideas Cover</label>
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
						<label htmlFor="ideaOneTitle">Idea - (1) - Title</label>
						<input
							{...register("ideaOneTitle", { required: true })}
							id="ideaOneTitle"
							type="name"
							required
						/>

						<label htmlFor="ideaOneDescription">Idea - (1) - Description</label>
						<input
							{...register("ideaOneDescription", { required: true })}
							id="ideaOneDescription"
							type="name"
							required
						/>

						<label htmlFor="ideaTwoTitle">Idea - (2) - Title</label>
						<input
							{...register("ideaTwoTitle", { required: true })}
							id="ideaTwoTitle"
							type="name"
							required
						/>

						<label htmlFor="ideaTwoDescription">Idea - (2) - Description</label>
						<input
							{...register("ideaTwoDescription", { required: true })}
							id="ideaTwoDescription"
							type="name"
							required
						/>

						<label htmlFor="ideaThreeTitle">Idea - (3) - Title</label>
						<input
							{...register("ideaThreeTitle", { required: true })}
							id="ideaThreeTitle"
							type="name"
							required
						/>

						<label htmlFor="ideaThreeDescription">
							Idea - (3) - Description
						</label>
						<input
							{...register("ideaThreeDescription", { required: true })}
							id="ideaThreeDescription"
							type="name"
							required
						/>

						<label htmlFor="ideaFourTitle">Idea - (4) - Title</label>
						<input
							{...register("ideaFourTitle", { required: true })}
							id="ideaFourTitle"
							type="name"
							required
						/>

						<label htmlFor="ideaFourDescription">
							Idea - (4) - Description
						</label>
						<input
							{...register("ideaFourDescription", { required: true })}
							id="ideaFourDescription"
							type="name"
							required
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

export default IdeasDasbboard;
