import { useContext } from "react";
import { CarritoContext } from "../context/CarritoContext";

const CarritoPages = () => {
    const {
        listaCompras,
        agregarCompras,
        aumentarCantidad,
        disminuirCantidad,
        eliminarCompras,
    } = useContext(CarritoContext);

    const calcularTotal = () => {
        return listaCompras
            .reduce(
                (total, compra) => total + compra.price * compra.cantidad,
                0
            )
            .toFixed(2);
    };

    const handleImpresion = () => {
        window.print();
    };

    return (
        <>
            <table class="table">
                <thead>
                    <tr>
                        <th scope="col">Nombre</th>
                        <th scope="col">Precio</th>
                        <th scope="col">Cantidad</th>
                        <th scope="col">Eliminar</th>
                    </tr>
                </thead>
                <tbody>
                    {listaCompras.map((compra) => (
                        <tr key={compra.id}>
                            <td>{compra.title}</td>
                            <td>{compra.price}</td>
                            <td>
                                <button
                                    type="button"
                                    className="btn btn-ouline"
                                    onClick={() => disminuirCantidad(compra.id)}
                                >
                                    -
                                </button>
                                <button className="btn btn-primary">
                                    {compra.cantidad}
                                </button>
                                <button
                                    type="button"
                                    className="btn btn-ouline"
                                    onClick={() => aumentarCantidad(compra.id)}
                                >
                                    +
                                </button>
                            </td>
                            <td>
                                <button
                                    type="button"
                                    className="btn btn-danger"
                                    onClick={() => eliminarCompras(compra.id)}
                                >
                                    Eliminar
                                </button>
                            </td>
                        </tr>
                    ))}
                    <th>
                        <b>Total</b>
                    </th>
                    <td></td>
                    <td></td>
                    <td>${calcularTotal()}</td>
                </tbody>
            </table>
            <div className="d-grid gap-2">
                <button
                    className="btn btn-primary"
                    onClick={handleImpresion}
                    disabled={listaCompras.length === 0}
                >
                    Comprar
                </button>
            </div>
        </>
    );
};

export default CarritoPages;
