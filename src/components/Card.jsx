
import "../styles/card.css";

import { useState } from "react";

const Card = ({
    imagen,
    titulo,
    descripcion,
    precio,
    handleAgregarAlCarrito,
    handleAumentarCantidad,
    handleDisminuirCantidad,
    handleEliminarCompras,
}) => {
    const [added, setAdded] = useState(false);

    const clickAgregar = () => {
        handleAgregarAlCarrito();   
        setAdded(true);
    };
    const clickQuitar = () => {
        handleEliminarCompras();
        setAdded(false);
    };
    return (
        <div className="tarjeta">
            <img src={imagen} alt="" className="tarjeta-imagen" />
            <div className="tarjeta-contenido">
                <h3 className="tarjeta-titulo">{titulo}</h3>
                <p className="tarjeta-descripcion">{descripcion}</p>
                <p className="tarjeta-precio">{precio}</p>
                {added ? (
                    <button
                        type="button"
                        className="boton-quitar"
                        onClick={clickQuitar}
                    >
                        Quitar
                    </button>
                ) : (
                    <button
                        type="button"
                        className="boton-agregar"
                        onClick={clickAgregar}
                    >
                        Agregar
                    </button>
                )}
            </div>
        </div>
    );
};

export default Card;
