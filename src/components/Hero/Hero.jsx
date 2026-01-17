import React from "react";
import HeroBack from "../../assets/heroBackground.png";
import { useQuery } from "react-query";
import { API } from "../../utils/apiService";

const Hero = () => {
	const { data: hero = [], isLoading } = useQuery({
		queryKey: ["hero"],
		queryFn: async () => {
			const data = await API.hero.getAll();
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
		<>
			{hero.map((sHero) => (
				<section
					id="home"
					key={sHero._id}
					className="hero"
					style={{ backgroundImage: `url(${HeroBack})` }}>
					<div className="container">
						<div className="hero-head">
							<div className="hero-left">
								<span>{sHero.heroTitle}</span>
								<h1>{sHero.heroName}</h1>
								<p>{sHero.heroDescription}</p>
								<div className="button-group">
									<a href="#contact">
										<button className="button-02 slideLeft">
											{sHero.buttonOne}
										</button>
									</a>
									<button className="button-02">{sHero.buttonTwo}</button>
								</div>
							</div>
							<div className="hero-right">
								<img src={API.image.getUrl(sHero.heroPhoto)} alt="Mahbubur Rahman" />
							</div>
						</div>
					</div>
				</section>
			))}
		</>
	);
};

export default Hero;
