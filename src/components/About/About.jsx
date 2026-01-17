import React from "react";
import { FaArrowRight } from "react-icons/fa6";
import { useQuery } from "react-query";
import { API } from "../../utils/apiService";

const About = () => {
	const {
		data: about = [],
		refetch,
		isLoading,
	} = useQuery({
		queryKey: ["about"],
		queryFn: async () => {
			const data = await API.about.getAll();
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
		<section id="about" className="about">
			<div className="container">
				{about.map((sAbout) => (
					<div key={sAbout._id} className="about-head">
						<div className="about-left-image">
							<img src={API.image.getUrl(sAbout.aboutPhoto)} alt="about" />
						</div>

						<div className="about-right">
							<h4>{sAbout.aboutTitle}</h4>
							<p>{sAbout.aboutDescription}</p>
							<span>Late talk with me</span>
							<a href="#contact">
								<button className="button-02">Message Me Or Subscribe</button>
							</a>
							{/* <p className='link-paragraph'><a href="">{sAbout.aboutEmail}</a> <FaArrowRight className='icon'/></p> */}
						</div>
					</div>
				))}
			</div>
		</section>
	);
};

export default About;
