import { createBrowserRouter } from "react-router-dom";
import ScrollToTop from "./ScrollToTop";
import Error from "../Common/Error/Error";
import Layout from "../Layout/Layout";
import Home from "../Pages/Home/Home";
import Massage from "../Pages/Massage/Massage";
import FitnessRehabPage from "../Pages/Fitness/FitnessRehabPage";
import SeatedMassagePage from "../Pages/SeatedMassage/SeatedMassagePage";
import BeautyRitualsPage from "../Pages/BeautyRituals/BeautyRitualsPage";
import QualificationsPage from "../Pages/QualificationsPage/QualificationsPage";
import ReviewsPage from "../Pages/ReviewsPage/ReviewsPage";
import BlogPage from "../Pages/BlogPage/BlogPage";
import CharityPage from "../Pages/CharityPage/CharityPage";
import EventsPage from "../Pages/EventsPage/EventsPage";


export const router = createBrowserRouter([
    {
        path: "/",
        element: <>
            <ScrollToTop />
            <Layout />
        </>,
        errorElement: <Error />,
        children: [
            {
                path: "/",
                element: <Home />
            },
            {
                path: "/massage-therapy",
                element: <Massage />
            },
            {
                path: "/fitness",
                element: <FitnessRehabPage />
            },
            {
                path: "/seated-massage",
                element: <SeatedMassagePage />
            },
            {
                path: "/beauty-packages",
                element: <BeautyRitualsPage />
            },
            {
                path: "/qualifications",
                element: <QualificationsPage />
            },
            {
                path: "/reviews",
                element: <ReviewsPage />
            },
            {
                path: "/blog",
                element: <BlogPage />
            },
            {
                path: "/charity",
                element: <CharityPage />
            },
            {
                path: "/events",
                element: <EventsPage />
            },
        ]
    },
]);