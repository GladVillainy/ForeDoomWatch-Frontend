import { Outlet } from "react-router";
import Sidebar from "../components/nav/Sidebar"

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