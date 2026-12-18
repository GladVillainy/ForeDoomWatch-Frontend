import { isRouteErrorResponse, useRouteError } from "react-router";
import { Link } from "react-router";

function ErrorPage(){
    const error = useRouteError();

    var errormsg = ""

    if(isRouteErrorResponse(error) && error.status === 404){
        errormsg = "Linket kan være ødelagt, eller så er siden flyttet."
    }

    return(
        <div>
            <p>{errormsg}</p>
            <Link to = "/">Home</Link>
        </div>
    )
} 
export default ErrorPage