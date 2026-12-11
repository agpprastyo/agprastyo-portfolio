import { Suspense, lazy } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Layout from "./components/Layout.jsx";
import Home from "./components/Home.jsx";

const NotFound = lazy(() => import("./components/NotFound.jsx"));
const BentoDashboard = lazy(() =>
    import("./v2/BentoDashboard.jsx").then((m) => ({ default: m.BentoDashboard }))
);

// Toggle version exclusively via environment variable: VITE_PORTFOLIO_VERSION="v2"
const isV2 = import.meta.env.VITE_PORTFOLIO_VERSION === "v2";

const RouteFallback = () => <div className="min-h-screen bg-background" />;

export const App = () => {
    if (isV2) {
        return (
            <Suspense fallback={<RouteFallback />}>
                <BentoDashboard />
            </Suspense>
        );
    }

    return (
        <BrowserRouter>
            <Suspense fallback={<RouteFallback />}>
                <Routes>
                    <Route path="/" element={<Layout />}>
                        <Route index element={<Home />} />
                        <Route path="*" element={<NotFound />} />
                    </Route>
                </Routes>
            </Suspense>
        </BrowserRouter>
    );
};
