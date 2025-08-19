import React from "react";
import './ShimmerProducts.css'

const ShimmerProducts = () => {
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
        {Array(20)
          .fill("")
          .map((_, idx) => (
            <div
              key={idx}
              style={{
                background: "#fff",
                borderRadius: "12px",
                boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                padding: "15px",
                textAlign: "center",
              }}
            >
              {/* Image shimmer */}
              <div
                className="shimmer"
                style={{
                  width: "100%",
                  height: "180px",
                  borderRadius: "10px",
                  marginBottom: "10px",
                }}
              ></div>

              {/* Title shimmer */}
              <div
                className="shimmer"
                style={{
                  width: "60%",
                  height: "18px",
                  borderRadius: "6px",
                  margin: "10px auto",
                }}
              ></div>

              {/* Price shimmer */}
              <div
                className="shimmer"
                style={{
                  width: "40%",
                  height: "16px",
                  borderRadius: "6px",
                  margin: "10px auto",
                }}
              ></div>

              {/* Buttons shimmer */}
              <div
                style={{
                  marginTop: "10px",
                  display: "flex",
                  justifyContent: "center",
                  gap: "8px",
                }}
              >
                <div
                  className="shimmer"
                  style={{
                    width: "70px",
                    height: "32px",
                    borderRadius: "8px",
                  }}
                ></div>
                <div
                  className="shimmer"
                  style={{
                    width: "70px",
                    height: "32px",
                    borderRadius: "8px",
                  }}
                ></div>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
};

export default ShimmerProducts;
