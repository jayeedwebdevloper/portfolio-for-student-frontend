import { FaCircleXmark } from "react-icons/fa6";
import { FaCloudUploadAlt } from "react-icons/fa";
import { useForm } from "react-hook-form";
import { useQuery } from "react-query";
import Loader from "../Loader/Loader";
import toast from "react-hot-toast";
import { useState } from "react";
import { API } from "../../utils/apiService";

const PortfolioDashboard = () => {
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
		formData.append("category", data.category);
		formData.append("description", data.description);
		formData.append("photo", fileName); // Required field

		try {
			const result = await API.portfolio.create(formData);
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
			toast.error("Error posting portfolio data");
		}
	};

	const {
		data: portfolio = [],
		refetch,
		isLoading,
	} = useQuery({
		queryKey: ["portfolio"],
		queryFn: async () => {
			const data = await API.portfolio.getAll();
			return data;
		},
	});

	if (isLoading) {
		return <Loader></Loader>;
	}

	const delatePortfolio = async (id) => {
		setSpinner(true);

		try {
			const data = await API.portfolio.delete(id);
			if (data.deletedCount > 0) {
				refetch();
				setSpinner(false);
				toast.success("Successfully Deleted!");
			}
		} catch (error) {
			setSpinner(false);
			toast.error("Error deleting portfolio");
		}
	};

	return (
		<>
			<div className="hero-dashboard">
				<div className="dashboard-title">
					<h3>
						Portfolio <span>Dashboard</span>
					</h3>
				</div>

				<div className="add-button">
					<button onClick={() => setModal(true)}>Add Portfolio</button>
				</div>
			</div>

			<div className="table-head">
				<table>
					<thead>
						<tr>
							<th>Portfolio Image</th>
							<th>Portfolio Title</th>
							<th>Portfolio Description</th>
							<th>Action</th>
						</tr>
					</thead>
					{portfolio
						.map((sPortfolio) => (
							<>
								<tbody>
									<tr>
										<td>
											<div className="images">
												<img src={API.image.getUrl(sPortfolio.portfolioPhoto)} alt="" />
											</div>
										</td>
										<td>
											<p>{sPortfolio.portfolioTitle}</p>
										</td>
										<td>
											<p>{sPortfolio.portfolioDescription}</p>
										</td>
										<td>
											<button onClick={() => delatePortfolio(sPortfolio._id)}>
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
						<h2>Add Portfolio Content</h2>
					</div>

					<FaCircleXmark onClick={() => formNull()} className="close-modal" />

					<div className="input-head">
						<label htmlFor="title">Portfolio Title</label>
						<input
							{...register("title", { required: true })}
							id="title"
							type="text"
							required
						/>

						<label htmlFor="title">Portfolio Category</label>
						<select
							name=""
							id="title"
							{...register("category", { required: true })}>
							<option disabled selected>
								Select Category
							</option>
							<option value="recherche">Recherche</option>
							<option value="teaching">Teaching</option>
							<option value="business">Business</option>
							<option value="social-welfare">Social Welfare</option>
						</select>

						<label htmlFor="description">Portfolio Description</label>
						<textarea
							{...register("description", { required: true })}
							id="description"
							type="name"
							required></textarea>

						<label htmlFor="image">Portfolio Image</label>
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

export default PortfolioDashboard;

/* const photo = new FormData();
photo.append('file', avatar);
		photo.append('upload_preset', 'texhunt');
		photo.append('cloud_name', 'dwhhi2u5p');



		fetch('https://api.cloudinary.com/v1_1/dwhhi2u5p/image/upload', {
			method: 'post',
			body: photo
		})
			.then(res => res.json())
			.then(data => {
				if (data.url) {
					const product = {
						title, desc, feature, composition, endUse, background, category,
						productImage: data.url
					} */
