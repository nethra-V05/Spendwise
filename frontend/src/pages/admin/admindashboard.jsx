
import { useEffect, useState } from "react";
import API from "../../components/api";
function Admindashboard() {

    const [userdata, setUserdata] = useState([]);

    useEffect(() => {

        const getdata = async () => {
            try {
                const response = await API.get("/api/users/getusers");

                if (response.data.success === true) {
                    setUserdata(response.data.data);
                    console.log("Users fetched successfully");
                } else {
                    console.log(response.data.message);
                }

            } catch (error) {
                console.error(error.response.message);
            }
        }

        getdata();

    }, []);

    return (
        <div className="admin-dashboard">

            <h1>SpendWise Admin Dashboard</h1>

            <div className="users-container">

                <h2>Registered Users</h2>

                <table className="users-table">

                    <thead>
                        <tr>
                            <th>S.No</th>
                            <th>User ID</th>
                            <th>Name</th>
                            <th>Email</th>
                        </tr>
                    </thead>

                    <tbody>

                        {userdata.map((user, index) => (

                            <tr key={user._id}>
                                <td>{index + 1}</td>
                                <td>{user._id}</td>
                                <td>{user.name}</td>
                                <td>{user.email}</td>
                            </tr>

                        ))}
                    </tbody>

                </table>

            </div>

        </div>
    );
}

export default Admindashboard;
