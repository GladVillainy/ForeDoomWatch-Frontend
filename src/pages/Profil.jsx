import { useEffect } from "react";
import facade from "../util/apiFacade";

function Profil (){
    const [user, setUser] = useState(null);
     useEffect(() => {
        facade.fetchData()

     })

    return(
        <p>Hej fra profil</p>
    )
}
export default Profil;