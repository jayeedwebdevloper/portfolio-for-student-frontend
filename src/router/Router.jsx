import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import MainLayout from "../Layout/MainLayout/MainLayout";
import Login from "../components/Login/Login";
import Dashboard from "../Layout/Dashboard/Dashboard";
import Register from "../components/Register/Register";
import HeroDashboard from "../components/HeroDashboard/HeroDashboard";
import AboutDashboard from "../components/AboutDashboard/AboutDashboard";
import PortfolioDashboard from "../components/PortfolioDashboard/PortfolioDashboard";
import ContactDashboard from "../components/ContactDashboard/ContactDashboard";
import ServicesDashboard from "../components/ServicesDashboard/ServicesDashboard";
import IdeasDasbboard from "../components/IdeasDasbboard/IdeasDasbboard";
import FooterDashboard from "../components/FooterDashboard/FooterDashboard";
import SubscribeDashbard from "../components/SubscribeDashbard/SubscribeDashbard";
import AdminRoute from "../AdminRoute/AdminRoute";
import PrivacyPolicy from "../components/PrivacyPolicy/PrivacyPolicy";

const router = createBrowserRouter([
	{
		path: "/",
		element: <App />,
		children: [
			{
				path: "/",
				element: <MainLayout />
			},
			{
				path: "/privacy-policy",
				element: <PrivacyPolicy />
			}
		]
	},
	{
		path: "/login",
		element: <Login />
	},
	{
		path: "/dashboard",
		element: <AdminRoute><Dashboard /></AdminRoute>,
		children:[
			{
				path: "/dashboard/home",
				element: <AdminRoute><HeroDashboard /></AdminRoute>
			},
			{
				path: "/dashboard/about",
				element: <AdminRoute><AboutDashboard /></AdminRoute>
			},
			{
				path: "/dashboard/portfolio",
				element: <AdminRoute><PortfolioDashboard /></AdminRoute>
			},
			{
				path: "/dashboard/ideas",
				element: <AdminRoute><IdeasDasbboard /></AdminRoute>
			},
			{
				path: "/dashboard/services",
				element: <AdminRoute><ServicesDashboard /></AdminRoute>
			},
			{
				path: "/dashboard/contact",
				element: <AdminRoute><ContactDashboard /></AdminRoute>
			},
			{
				path: "/dashboard/footer",
				element: <AdminRoute><FooterDashboard /></AdminRoute>
			},
			{
				path: "/dashboard/message-subscribe",
				element: <AdminRoute><SubscribeDashbard /></AdminRoute>
			}
		]
	}
]);

export default router;