import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import { RouterProvider } from "react-router-dom";
import router from "./router/Router.jsx";
import UserContext from "./context/UserContext.jsx";
import { QueryClient, QueryClientProvider } from "react-query";
import { Toaster } from "react-hot-toast";

const queryClient = new QueryClient();

ReactDOM.createRoot(document.getElementById("root")).render(

	<React.StrictMode>
		<QueryClientProvider client={queryClient}>
			<UserContext>
				<RouterProvider router={router} />
				<Toaster />
			</UserContext>
		</QueryClientProvider>
	</React.StrictMode>,
);