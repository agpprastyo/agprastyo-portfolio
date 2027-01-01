import { Outlet } from "react-router-dom";
import TableOfContents from "./TableOfContents";
import { ThemeToggle } from "./ThemeToggle";
import FontToggle from "./FontToggle";
import DensityToggle from "./DensityToggle";

const Layout = () => {
    return (
        <div className="relative min-h-screen w-full overflow-x-clip bg-background text-foreground flex flex-col items-center bg-notion-dots">
            
            {/* Header Controls: in-flow over the cover on mobile so they never cover page text; fixed on desktop */}
            <div className="absolute top-4 right-4 md:fixed md:top-6 md:right-12 z-[100] flex items-center gap-0.5 p-1 rounded-full bg-background/90 backdrop-blur-md border border-border/60 shadow-sm">
                <FontToggle />
                <DensityToggle />
                <ThemeToggle />
            </div>

            {/* Right side floating navigation */}
            <div className="hidden xl:block fixed right-0 top-0 h-screen w-48 pointer-events-none z-50">
                <TableOfContents />
            </div>
            
            {/* Main Content Area */}
            <main id="main-scroll-area" className="w-full flex-1 flex justify-center relative">
                
                {/* Full-width wrapper so page covers can go edge-to-edge; pages center their own content */}
                <div className="w-full min-h-full">
                    <div className="pb-24">
                        <Outlet />
                    </div>
                </div>

            </main>

        </div>
    );
};

export default Layout;
