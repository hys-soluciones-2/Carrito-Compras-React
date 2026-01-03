import { CarritoContext } from "./CarritoContext";
import { createContext } from "react";
import { useReducer } from "react";
import { comprasReducer } from "./comprasReducer";

const initialState = [];

const CarritoProvider = ({ children }) => {
    const [listaCompras, dispatch] = useReducer(comprasReducer, initialState);

    const agregarCompras = (compra) => {
        compra.cantidad = 1;
        const action = {
            type: "AGREGAR_COMPRAS",
            payload: compra,
        };
        dispatch(action);
    };
    const aumentarCantidad = (id) => {
        const action = {
            type: "AUMENTAR_CANTIDAD",
            payload: id,
        };
        dispatch(action);
    };
    const disminuirCantidad = (id) => {
        const action = {
            type: "DISMINUIR_CANTIDAD",
            payload: id,
        };
        dispatch(action);
    };
    const eliminarCompras = (id) => {
        const action = {
            type: "ELIMINAR_COMPRAS",
            payload: id,
        };
        dispatch(action);
    };

    // const comprasReducer = (state = initialState, action = {}) => {
    //     switch (action.type) {
    //         case "AGREGAR_COMPRAS":
    //             return [...state, action.payload];
    //         case "AUMENTAR_CANTIDAD":
    //             return state.map((compra) => {
    //                 if (compra.id === action.payload) {
    //                     return { ...compra, cantidad: compra.cantidad + 1 };
    //                 }
    //                 return compra;
    //             });
    //         case "DISMINUIR_CANTIDAD":
    //             return state.map((compra) => {
    //                 if (compra.id === action.payload) {
    //                     return { ...compra, cantidad: compra.cantidad - 1 };
    //                 }
    //                 return compra;
    //             });
    //         case "ELIMINAR_COMPRAS":
    //             return state.filter((compra) => compra.id !== action.payload);
    //         default:
    //             return state;
    //     }
    // };
    return (
        <CarritoContext.Provider
            value={{
                listaCompras,
                agregarCompras,
                aumentarCantidad,
                disminuirCantidad,
                eliminarCompras,
            }}
        >
            {children}
        </CarritoContext.Provider>
    );
};

export default CarritoProvider;
