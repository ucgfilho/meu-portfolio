import {BrowserRouter, Route, Routes} from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import {useIconMotion} from "./components/icons/useIconMotion";

const App = () => {
    useIconMotion();

    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Index/>}/>
                {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
                <Route path="*" element={<NotFound/>}/>
            </Routes>
        </BrowserRouter>
    );
};

export default App;
