import React, { useState } from "react";
import { FaCircleXmark } from "react-icons/fa6";
import { FaCloudUploadAlt } from "react-icons/fa";
import { useForm } from "react-hook-form";
import { useQuery } from "react-query";
import Loader from "../Loader/Loader";
import toast from "react-hot-toast";
import { API } from "../../utils/apiService";

const SubscribeDashbard = () => {
	const [isSpinner, setSpinner] = useState(false);

	const {
		data: message = [],
		refetch,
		isLoading,
	} = useQuery({
		queryKey: ["message"],
		queryFn: async () => {
			const data = await API.message.getAll();
			return data;
		},
	});

	const delateMessage = async (id) => {
		setSpinner(true);

		try {
			const data = await API.message.delete(id);
			if (data.deletedCount > 0) {
				refetch();
				setSpinner(false);
				toast.success("Successfully Deleted!");
			}
		} catch (error) {
			setSpinner(false);
			toast.error("Error deleting message");
		}
	};

	if (isLoading) {
		return <Loader></Loader>;
	}

	return (
		<>
			<div className="hero-dashboard">
				<div className="dashboard-title">
					<h3>
						<span>Message </span>List
					</h3>
				</div>

				<div className="add-button"></div>
			</div>

			<div className="table-head">
				<table>
					<thead>
						<tr>
							<th>Email</th>
							<th>Number</th>
							<th>Message</th>
							<th>Action</th>
						</tr>
					</thead>
					{message
						.map((sMessage) => (
							<>
								<tbody>
									<tr>
										<td>
											<p>{sMessage.userEmail}</p>
										</td>
										<td>
											<p>{sMessage.userPhone}</p>
										</td>
										<td>
											<p>{sMessage.userMessage}</p>
										</td>
										<td>
											<button onClick={() => delateMessage(sMessage._id)}>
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

			<div className={(isSpinner && "spinner-head show") || "spinner-head"}>
				<div className="spinner-text">
					<span className="loader"></span>
					<p className="">Please Wait ..</p>
				</div>
			</div>
		</>
	);
};

export default SubscribeDashbard;
