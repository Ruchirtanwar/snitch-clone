import PageNotFound from "./pages/PageNotFound.jsx"
import Register from "../features/auth/pages/Register.jsx"
import Login from "../features/auth/pages/Login.jsx"
import { createBrowserRouter } from "react-router-dom"

const routes = createBrowserRouter([
     {
    path: "*",
    element: <PageNotFound/>,
  },
    {
        path:"/",
        element:<h1> welcome</h1>
    },
       {
        path:"/register",
        element:<Register/>
    },
       {
        path:"/login",
        element:<Login/>
    },
])
export default routes