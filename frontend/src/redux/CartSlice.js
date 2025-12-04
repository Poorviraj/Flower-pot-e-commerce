import { createSlice } from "@reduxjs/toolkit";

const savedItems = JSON.parse(localStorage.getItem("cartItems")) || [];

const initialState = {
    cartItems: savedItems,

    subtotal: savedItems.reduce((sum, item) => sum + item.qty * item.price, 0),
    tax: savedItems.reduce((sum, item) => sum + item.qty * item.price * 0.10, 0),
    shipping: savedItems.length > 0 ? 500 : 0,

    totalQty: savedItems.reduce((sum, item) => sum + item.qty, 0),
    totalPrice:
        savedItems.reduce((sum, item) => sum + item.qty * item.price, 0) +
        savedItems.reduce((sum, item) => sum + item.qty * item.price * 0.10, 0) +
        (savedItems.length > 0 ? 500 : 0)
};

const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        addToCart: (state, action) => {
            const product = action.payload;
            const exist = state.cartItems.find(item => item._id === product._id);

            if (exist) {
                exist.qty += 1;
            } else {
                state.cartItems.push({ ...product, qty: 1 });
            }

            cartSlice.caseReducers.calculateTotals(state);
            localStorage.setItem("cartItems", JSON.stringify(state.cartItems));
        },

        removeFromCart: (state, action) => {
            const id = action.payload;
            state.cartItems = state.cartItems.filter(item => item._id !== id);

            cartSlice.caseReducers.calculateTotals(state);
            localStorage.setItem("cartItems", JSON.stringify(state.cartItems));
        },

        increaseQty: (state, action) => {
            const item = state.cartItems.find(i => i._id === action.payload);
            if (item) item.qty += 1;

            cartSlice.caseReducers.calculateTotals(state);
            localStorage.setItem("cartItems", JSON.stringify(state.cartItems));
        },

        decreaseQty: (state, action) => {
            const item = state.cartItems.find(i => i._id === action.payload);
            if (item && item.qty > 1) item.qty -= 1;

            cartSlice.caseReducers.calculateTotals(state);
            localStorage.setItem("cartItems", JSON.stringify(state.cartItems));
        },

        // ⭐ NEW UPDATED TOTAL CALCULATION
        calculateTotals: (state) => {
            // Subtotal
            state.subtotal = state.cartItems.reduce(
                (sum, item) => sum + item.qty * item.price,
                0
            );

            // Tax = 10%
            state.tax = state.cartItems.reduce(
                (sum, item) => sum + item.qty * item.price * 0.10,
                0
            );

            // Shipping = ₹500 if items exist
            state.shipping = state.cartItems.length > 0 ? 500 : 0;

            // Total Qty
            state.totalQty = state.cartItems.reduce((sum, item) => sum + item.qty, 0);

            // Final Total
            state.totalPrice = state.subtotal + state.tax + state.shipping;
        },

        clearCart: (state) => {
            state.cartItems = [];
            state.subtotal = 0;
            state.tax = 0;
            state.shipping = 0;
            state.totalQty = 0;
            state.totalPrice = 0;

            localStorage.removeItem("cartItems");
        },
    },
});

export const {
    addToCart,
    removeFromCart,
    increaseQty,
    decreaseQty,
    clearCart 
} = cartSlice.actions;

export default cartSlice.reducer;
