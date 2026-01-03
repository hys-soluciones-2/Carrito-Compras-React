import NadBar from "./components/NadBar";
import { Routes, Route, Navigate } from "react-router-dom";
import ComprasPage from "./pages/ComprasPage";
import CarritoPages from "./pages/CarritoPages";
import { ProductosProvider } from "./context/ProductosProvider";
import CarritoProvider from "/src/context/CarritoProvider.jsx"; // ✅ Correcto

const CarritoApp = () => {
    return (
        <ProductosProvider>
            <CarritoProvider>
                <NadBar />
                <hr />
                <div className="container">
                    <Routes>
                        <Route path="/" element={<ComprasPage />} />
                        <Route path="/carrito" element={<CarritoPages />} />
                        <Route path="/" element={<Navigate to="/" />} />
                    </Routes>
                </div>
            </CarritoProvider>
        </ProductosProvider>
    );
};

export default CarritoApp;
