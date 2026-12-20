import { Outlet } from "react-router";
import Sidebar from "../components/nav/Sidebar"
import styles from "./DashboardLayout.module.css";

function DashboardLayout(){
    return (
        <div className={styles.layout} >
            <Sidebar/>
            <main className={styles.main}>
                <Outlet/>
            </main>
        </div>
    );
}
export default DashboardLayout