import React, { useState } from "react";
import { useQuery } from "react-query";
import { FaCircleXmark } from "react-icons/fa6";
import { API } from "../../utils/apiService";

const Portfolio = () => {
	const [modal, setModal] = useState(false);
	const [modalData, setModalData] = useState(null);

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

	const defaultData = portfolio.filter(
		(item) => item.portfolioCategory === "recherche",
	);

	const [active, setActive] = useState("recherche");
	const [data, setData] = useState(portfolio);

	const doFilter = (category) => {
		setActive(category);

		const filterData = portfolio.filter(
			(item) => item.portfolioCategory === category,
		);

		setData(filterData);
	};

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

	const openModal = (data) => {
		setModalData(data);
		setModal(true);
	};

	return (
		<section className="portfolio">
			<div className="container">
				<div className="portfolio-title">
					<h2>
						My <span>Portfolio</span>
					</h2>
				</div>

				<div className="portfolio-main">
					<div className="filter-btns">
						{["recherche", "teaching", "business", "social-welfare"].map(
							(category) => (
								<button
									key={category}
									className={`${active === category ? "active" : ""}`}
									onClick={() => doFilter(category)}>
									{category}
								</button>
							),
						)}
					</div>

					<div className="portfolio-head">
						{(data.length < 1 &&
							defaultData
								.map((sData) => (
									<div
										key={sData._id}
										className="portfolio-item"
										onClick={() => openModal(sData)}>
										<img src={API.image.getUrl(sData.portfolioPhoto)} alt="" />
									</div>
								))
								.slice(0, 9)) ||
							data
								.map((sData) => (
									<div
										onClick={() => openModal(sData)}
										key={sData._id}
										className="portfolio-item">
										<img src={sData.portfolioPhoto} alt="" />
									</div>
								))
								.slice(0, 9)}
					</div>
				</div>
			</div>

			<div className={(modal && "modal show") || "modal"}>
				<div className="modal-head  showModal">
					<FaCircleXmark
						onClick={() => setModal(false)}
						className="close-modal"
					/>
					<div className="modal-header">
						<h2>{modalData?.portfolioTitle}</h2>
					</div>

					<div className="input-head">
						<div id="image-head">
							<img src={API.image.getUrl(modalData?.portfolioPhoto)} alt="" />
						</div>
						<p className="show-service">
							<b>Description : </b>
							{modalData?.portfolioDescription}
						</p>
					</div>
				</div>
			</div>
		</section>
	);
};

export default Portfolio;
