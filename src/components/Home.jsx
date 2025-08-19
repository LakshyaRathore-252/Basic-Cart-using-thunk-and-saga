import React, { useEffect } from 'react'
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from '../features/productThunks';
import { addCartRequest, removeCartRequest } from '../features/slice/cartSlice';
import ShimmerProducts from './ShimmerProducts';

const Home = () => {
    const { products, loading } = useSelector((state) => state.products);
    const dispatch = useDispatch();
    useEffect(() => {
        dispatch(fetchProducts()); // Thunk
    }, [dispatch]);

    console.log(products)

    if(loading) {
        return <ShimmerProducts />;
    }

    return (
        <div style={{ padding: "20px" }}>
            <h1 style={{ textAlign: "center", marginBottom: "20px" }}>🛒 Products</h1>

           

            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
                    gap: "20px",
                }}
            >
                {products.map((p) => (
                    <div
                        key={p?.id}
                        style={{
                            background: "#fff",
                            borderRadius: "12px",
                            boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                            padding: "15px",
                            textAlign: "center",
                            transition: "transform 0.2s ease, box-shadow 0.2s ease",
                            cursor: "pointer",
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.transform = "translateY(-5px)";
                            e.currentTarget.style.boxShadow = "0 8px 16px rgba(0,0,0,0.15)";
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = "translateY(0)";
                            e.currentTarget.style.boxShadow = "0 4px 10px rgba(0,0,0,0.1)";
                        }}
                    >
                        <img
                            src={p?.thumbnail}
                            alt={p?.title}
                            style={{
                                width: "100%",
                                height: "180px",
                                objectFit: "cover",
                                borderRadius: "10px",
                                marginBottom: "10px",
                            }}
                        />
                        <h3 style={{ fontSize: "18px", margin: "10px 0" }}>{p?.title}</h3>
                        <p style={{ fontSize: "16px", fontWeight: "bold", color: "#2c3e50" }}>
                            ${p?.price}
                        </p>

                        <div style={{ marginTop: "10px" }}>
                            <button
                                onClick={() => dispatch(addCartRequest(p))}
                                style={{
                                    padding: "8px 15px",
                                    marginRight: "8px",
                                    border: "none",
                                    borderRadius: "8px",
                                    background: "#3498db",
                                    color: "white",
                                    cursor: "pointer",
                                }}
                            >
                                Add
                            </button>
                            <button
                                onClick={() => dispatch(removeCartRequest(p.id))}
                                style={{
                                    padding: "8px 15px",
                                    border: "none",
                                    borderRadius: "8px",
                                    background: "#e74c3c",
                                    color: "white",
                                    cursor: "pointer",
                                }}
                            >
                                Remove
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Home