import { isRouteErrorResponse, useRouteError } from "react-router";
import { Link } from "react-router";

function ErrorPage(){
    const error = useRouteError();

    var errormsg = ""

    if(isRouteErrorResponse(error) && error.status === 404){
        errormsg = "The link may be broken, or the page has moved."
    }

    return(
        <div>
            <p>{errormsg}</p>
            <Link to = "/">Home</Link>
        </div>
    )
} 
export default ErrorPage