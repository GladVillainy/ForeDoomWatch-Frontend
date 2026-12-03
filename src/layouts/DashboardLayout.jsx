import { Outlet } from "react-router";
import Sidebar from "../components/sidebar";

function DashboardLayout(){
    return (
        <div>
            <Sidebar/>
            <main>
                <Outlet/>
            </main>
        </div>
    );
}
export default DashboardLayout