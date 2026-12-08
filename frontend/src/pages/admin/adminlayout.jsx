import { Link, Outlet } from "react-router-dom";

function Admin() {
    return ( 
        <>
        <div>Admin</div>
        <nav>
        <Link to={"/admin/adminlogin"}>Admin Login</Link>
        <Link to={"/admin/admindashboard"}>Admin Dashboard</Link>
        </nav>
        <Outlet/>
        </>
        

     );
}

export default Admin;