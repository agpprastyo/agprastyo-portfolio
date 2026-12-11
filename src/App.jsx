import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Layout from "./components/Layout.jsx";
import Home from "./components/Home.jsx";
import NotFound from "./components/NotFound.jsx";
import { BentoDashboard } from "./v2/BentoDashboard.jsx";

// Toggle version exclusively via environment variable: VITE_PORTFOLIO_VERSION="v2"
const isV2 = import.meta.env.VITE_PORTFOLIO_VERSION === "v2";

export const App = () => {
    if (isV2) {
        return <BentoDashboard />;
    }

    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Layout />}>
                    <Route index element={<Home />} />
                    <Route path="*" element={<NotFound />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
};
