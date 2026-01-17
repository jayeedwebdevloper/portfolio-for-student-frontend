import React from "react";
import { useQuery } from "react-query";
import { API } from "../../utils/apiService";

const Ideas = () => {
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
		<div>
			{ideas.map((sIdea) => (
				<section key={sIdea._id} id="ideas" className="ideas">
					<div className="idea-image">
						<img src={API.image.getUrl(sIdea.ideaPhoto)} alt="ideas" />

						<div className="idea-content">
							<div className="content-top">
								<h1>{sIdea.ideaTitle}</h1>
								<p>{sIdea.ideaDescription}</p>
							</div>

							<div className="content-bottom">
								<div className="I-Icon">
									<div
										className="icon">
										<img src={API.image.getUrl(sIdea.ideaOneIcon)} alt={sIdea.ideaOneTitle} style={{ width: '50px', height: '50px' }} />
									</div>

									<div className="iDes">
										<h2>{sIdea.ideaOneTitle}</h2>
										<p>{sIdea.ideaOneDescription}</p>
									</div>
								</div>

								<div className="I-Icon">
									<div
										className="icon">
										<img src={API.image.getUrl(sIdea.ideaTwoIcon)} alt={sIdea.ideaTwoTitle} style={{ width: '50px', height: '50px' }} />
									</div>

									<div className="iDes">
										<h2>{sIdea.ideaTwoTitle}</h2>
										<p>{sIdea.ideaTwoDescription}</p>
									</div>
								</div>

								<div className="I-Icon">
									<div
										className="icon">
										<img src={API.image.getUrl(sIdea.ideaThreeIcon)} alt={sIdea.ideaThreeTitle} style={{ width: '50px', height: '50px' }} />
									</div>

									<div className="iDes">
										<h2>{sIdea.ideaThreeTitle}</h2>
										<p>{sIdea.ideaThreeDescription}</p>
									</div>
								</div>

								<div className="I-Icon">
									<div
										className="icon">
										<img src={API.image.getUrl(sIdea.ideaFourIcon)} alt={sIdea.ideaFourTitle} style={{ width: '50px', height: '50px' }} />
									</div>

									<div className="iDes">
										<h2>{sIdea.ideaFourTitle}</h2>
										<p>{sIdea.ideaFourDescription}</p>
									</div>
								</div>
							</div>
						</div>
					</div>
				</section>
			))}
		</div>
	);
};

export default Ideas;
