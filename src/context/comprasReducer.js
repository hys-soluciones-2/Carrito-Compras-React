export const comprasReducer = (state, action) => {
    switch (action.type) {
        case "AGREGAR_COMPRAS":
            return [...state, action.payload];
        case "AUMENTAR_CANTIDAD":
            return state.map((compra) => {
                if (compra.id === action.payload) {
                    return { ...compra, cantidad: compra.cantidad + 1 };
                }
                return compra;
            });
        case "DISMINUIR_CANTIDAD":
            return state.map((compra) => {
                if (compra.id === action.payload) {
                    return { ...compra, cantidad: compra.cantidad - 1 };
                }
                return compra;
            });
        case "ELIMINAR_COMPRAS":
            return state.filter((compra) => compra.id !== action.payload);
        default:
            return state;
    }
};
