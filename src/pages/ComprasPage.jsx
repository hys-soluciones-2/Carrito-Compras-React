import Card from "../components/Card";
import { useContext } from "react";
import { ProductosContext } from "../context/ProductosContext";
import { CarritoContext } from "../context/CarritoContext";

const ComprasPage = () => {
    const { productos, loading, error } = useContext(ProductosContext);

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error}</div>;
    const {
        listaCompras,
        agregarCompras,
        aumentarCantidad,
        disminuirCantidad,
        eliminarCompras,
    } = useContext(CarritoContext);

    const handleAgregarAlCarrito = (producto) => {
        agregarCompras(producto);
    };
    const handleAumentarCantidad = (id) => {
        aumentarCantidad(id);
    };
    const handleDisminuirCantidad = (id) => {
        disminuirCantidad(id);
    };
    const handleEliminarCompras = (id) => {
        eliminarCompras(id);
    };
    return (
        <>
            <h1>Compras</h1>
            <hr />
            <div className="container">
                {productos.map((producto) => (
                    <Card
                        key={producto.id}
                        imagen={producto.image}
                        titulo={producto.title}
                        descripcion={producto.description}
                        precio={producto.price}
                        handleAgregarAlCarrito={() =>   handleAgregarAlCarrito(producto)}
                        handleAumentarCantidad={() => handleAumentarCantidad(producto.id)}
                        handleDisminuirCantidad={() => handleDisminuirCantidad(producto.id)}
                        handleEliminarCompras={() => handleEliminarCompras(producto.id)}
                    />
                ))}
            </div>
        </>
    );
};

export default ComprasPage;
