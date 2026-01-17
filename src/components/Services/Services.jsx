import React, { useState } from "react";
import { FaArrowRight } from "react-icons/fa6";
import { SiOnlyoffice } from "react-icons/si";
import { useQuery } from "react-query";
import { FaCircleXmark } from "react-icons/fa6";
import { API } from "../../utils/apiService";

const Services = () => {
	const [modal, setModal] = useState(false);
	const [modalData, setModalData] = useState(null);

	const {
		data: service = [],
		refetch,
		isLoading,
	} = useQuery({
		queryKey: ["service"],
		queryFn: async () => {
			const data = await API.service.getAll();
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

	const openModal = (data) => {
		setModalData(data);
		setModal(true);
	};

	return (
		<section className="services">
			<div className="container">
				{/* <div className="title"><SiOnlyoffice className='icon' /> What Services you will Get from me!</div> */}
				<div className="portfolio-title">
					<h2>
						My <span>Services</span>
					</h2>
				</div>

				<div className="services-head">
					{service.map((sService) => (
						<div
							key={sService._id}
							className="services-item"
							onClick={() => openModal(sService)}>
							<div
								className="sBoxIcon">
								<img src={API.image.getUrl(sService.serviceIcon)} alt={sService.serviceTitle} style={{ width: '60px', height: '60px' }} />
							</div>
							<div className="sBoxTitle">
								<h2>{sService.serviceTitle}</h2>
							</div>
							<div className="sBoxDes">
								<p>{sService.serviceDescription}</p>
							</div>
							<div className="sBoxLink">
								<a>Learn More</a>
								<FaArrowRight className="icon" />
							</div>
						</div>
					))}
				</div>
			</div>

			<div className={(modal && "modal show") || "modal"}>
				<div className="modal-head  showModal">
					<FaCircleXmark
						onClick={() => setModal(false)}
						className="close-modal"
					/>
					<div className="modal-header">
						<h2>{modalData?.serviceTitle}</h2>
					</div>

					<div className="input-head">
						<div
							id="image-head"
							className="image-heads">
							<img src={API.image.getUrl(modalData?.serviceIcon)} alt={modalData?.serviceTitle} style={{ width: '80px', height: '80px' }} />
						</div>
						<p className="show-service">
							<b>Description :</b> {modalData?.serviceDescription}
						</p>
					</div>
				</div>
			</div>
		</section>
	);
};

export default Services;
