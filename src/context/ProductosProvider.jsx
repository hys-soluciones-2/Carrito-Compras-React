import { ProductosContext } from "./ProductosContext";
import { useState } from "react";
import { useEffect } from "react";

export const ProductosProvider = ({ children }) => {
    const [productos, setProductos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchProductos = async () => {
        try {
            const response = await fetch("https://fakestoreapi.com/products");
            if (!response.ok) {
                throw new Error("Error fetching products");
            }
            const data = await response.json();
            console.log(data);
            setProductos(data);
        } catch (err) {
            console.error(err);
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProductos();
    }, []);
    return (
        <ProductosContext.Provider value={{ productos, loading, error }}>
            {children}
        </ProductosContext.Provider>
    );
};
