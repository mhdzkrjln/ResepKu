import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Recipe from "../pages/Recipe";
import Template from "../Template";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <Template />,
        children: 
        [
            {
                path: "/",
                element: <App />
            },
            {
                path: "/recipe/:id",
                element: <Recipe />
            }
        ]
    }
])