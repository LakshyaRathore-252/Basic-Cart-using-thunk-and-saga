import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeCartRequest } from "../features/slice/cartSlice"; // ✅ import remove action
import ShimmerCart from "./ShimmerCart";

const Cart = () => {
    const { items, loading } = useSelector((state) => state.cart);
    const dispatch = useDispatch();

    if (loading) {
        return <ShimmerCart />;
    }

    return (
        <div
            style={{
                maxWidth: "500px",
                margin: "30px auto",
                padding: "20px",
                borderRadius: "12px",
                background: "#fff",
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            }}
        >
            <h2
                style={{
                    textAlign: "center",
                    marginBottom: "20px",
                    color: "#2c3e50",
                }}
            >
                🛍️ Cart
            </h2>

            {items.length === 0 ? (
                <p style={{ textAlign: "center", color: "#888" }}>
                    Your cart is empty.
                </p>
            ) : (
                <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                    {items.map((i) => (
                        <li
                            key={i.id}
                            style={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                padding: "10px 12px",
                                marginBottom: "12px",
                                borderRadius: "8px",
                                background: "#f9f9f9",
                                boxShadow: "0 2px 5px rgba(0,0,0,0.05)",
                            }}
                        >
                            {/* Left side: thumbnail + title */}
                            <div style={{ display: "flex", alignItems: "center" }}>
                                <img
                                    src={i.thumbnail}
                                    alt={i.title}
                                    style={{
                                        width: "50px",
                                        height: "50px",
                                        borderRadius: "8px",
                                        objectFit: "cover",
                                        marginRight: "10px",
                                    }}
                                />
                                <span style={{ fontSize: "16px", fontWeight: "500" }}>
                                    {i.title}
                                </span>
                            </div>

                            {/* Right side: price + remove */}
                            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                                <span style={{ fontWeight: "bold", color: "#27ae60" }}>
                                    ${i.price}
                                </span>
                                <button
                                    onClick={() => dispatch(removeCartRequest(i.id))}
                                    style={{
                                        padding: "6px 12px",
                                        border: "none",
                                        borderRadius: "6px",
                                        background: "#e74c3c",
                                        color: "#fff",
                                        cursor: "pointer",
                                    }}
                                >
                                    ❌ Remove
                                </button>
                            </div>
                        </li>
                    ))}
                </ul>
            )}

            {items.length > 0 && (
                <div
                    style={{
                        marginTop: "15px",
                        textAlign: "center",
                        fontWeight: "bold",
                        fontSize: "18px",
                        color: "#2c3e50",
                        borderTop: "1px solid #ddd",
                        paddingTop: "10px",
                    }}
                >
                    Total: $
                    {items.reduce((acc, curr) => acc + curr.price, 0).toFixed(2)}
                </div>
            )}
        </div>
    );
};

export default Cart;
