import { createBrowserRouter } from "react-router";
import Homepage from "../pages/Homepage";
import MainLayout from "../layouts/MainLayout";
import Aboutme from "../pages/Aboutme";
import Form from "../components/Form/Form";
import Posts from "../components/Posts/Posts";
import SinglePostPage from "../pages/SinglePostPage";
import { BASE_API } from "../utils/constant";
import ErrorPage from "../pages/ErrorPage";
import AuthLayout from "../layouts/AuthLayout";

export const router = createBrowserRouter([
    {
        path: "/",
        Component: MainLayout,
        children: [
            {
                index: true,
                Component: Homepage,
            },
            {
                path: "login",
                Component: Form
            },
            {
                path: "*",
                loader: ({params})=>{
                    console.log("catchall",params["*"]?.split("/") )
                    return params["*"]?.split("/")
                },
                Component: ErrorPage
            },
            {
                path: "aboutme",
                Component: AuthLayout,
                children: [
                    {
                        path: "artikel",
                        Component: Posts
                    },
                    {
                        path: "artikel/:postId",
                        loader: async ({ params }) => {
                            try {
                                const response = await fetch(`${BASE_API}/posts/${params.postId}`)
                                if (!response.ok) {
                                    throw Error("failed to fetch")
                                }
                                return await response.json()

                            } catch (err) {
                                console.log("error", err)
                            }
                        },
                        Component: SinglePostPage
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