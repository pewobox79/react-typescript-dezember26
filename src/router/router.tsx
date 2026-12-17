import { createBrowserRouter } from "react-router";
import Homepage from "../pages/Homepage";
import MainLayout from "../layouts/MainLayout";
import Aboutme from "../pages/Aboutme";
import Form from "../components/Form/Form";
import List from "../components/List/List";
import Posts from "../components/Posts/Posts";

export const router = createBrowserRouter([

    {
        path: "/",
        Component: MainLayout,
        children: [
            {
                index: true,
                Component: Homepage,
            }, {
                path: "aboutme",
                Component: Aboutme,
                children:[
                    {
                       path: "peter",
                       Component: Form 
                    },
                    {
                       path: "klaus",
                       Component: Posts 
                    }
                ]
            }
        ]

    },
    {
        path: "/dashboard",
        Component: Form
    }

])