import React, { useContext, useState } from "react";
import { MdOutlineHomeWork } from "react-icons/md";
import { IoMenu } from "react-icons/io5";
import { Link, NavLink, Outlet } from "react-router-dom";
import { AuthContext } from "../../context/UserContext";
import profile from '../../assets/profile-avator.jpg';

const DashboardHeader = () => {

	const {logOut} = useContext(AuthContext);

	const [dashboardMenu, setDashboardMenu] = useState(true);
	const [dashboardLog, setDashboardLog] = useState(true);

	const closeMenu = () => {

		setDashboardMenu(true);
		setDashboardLog(true);
	}

	const signOut = () => {

		logOut();
		closeMenu();
	}

	return (
		<>
			<div className="dashboard">
				<div className="dashboard-header">
					<div className="dashboard-menu">
						<IoMenu
							onClick={() => {
								setDashboardMenu(!dashboardMenu);
							}}
							className="icon"
						/>
					</div>

					<div className="dashboard-logo">
						<div className="logo">
							<a href="">
								<MdOutlineHomeWork className="icon" />
								<span>Dash</span>Board
							</a>
						</div>
					</div>

					<div className="dashboard-logout">
						<div className="image" onClick={() => {
								setDashboardLog(!dashboardLog);
							}}>
							<img src={profile} alt="" />
						</div>
					</div>
				</div>
			</div>

			<div className="dashboard-content">
				<div className="s-none">
					<h2>Hello</h2>
				</div>
				<div
					className={
						(dashboardMenu && "dashboard-side-bar") || "dashboard-side-bar show"
					}>
					<ul>
						<li>
							<NavLink  onClick={()=> closeMenu()} to="/dashboard/home">Home</NavLink>
						</li>
						<li>
						<NavLink  onClick={()=> closeMenu()} to="/dashboard/about">About</NavLink>
						</li>
						<li>
						<NavLink  onClick={()=> closeMenu()} to="/dashboard/portfolio">Portfolio</NavLink>
						</li>
						<li>
						<NavLink  onClick={()=> closeMenu()} to="/dashboard/services">Services</NavLink>
						</li>
						<li>
						<NavLink  onClick={()=> closeMenu()} to="/dashboard/ideas">Ideas</NavLink>
						</li>
						<li>
						<NavLink  onClick={()=> closeMenu()} to="/dashboard/contact">Contact</NavLink>
						</li>
						<li>
						<NavLink  onClick={()=> closeMenu()} to="/dashboard/footer">Footer</NavLink>
						</li>
						<li>
						<NavLink  onClick={()=> closeMenu()} to="/dashboard/message-subscribe">Message</NavLink>
						</li>
					</ul>
				</div>

				<div className={dashboardLog && "dashboard-logout-menu" || "dashboard-logout-menu show"}>
					<ul>
						<li>
							<Link to="/" onClick={()=> closeMenu()}>View Site</Link>
						</li>
						<li>
							<Link onClick={()=> signOut()}>LogOut</Link>
						</li>
					</ul>
				</div>

				<div className="dashboard-main">
					<Outlet></Outlet>
				</div>
			</div>
		</>
	);
};

export default DashboardHeader;
