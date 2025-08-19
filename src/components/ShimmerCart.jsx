import React from "react";

const ShimmerCart = () => {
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

      <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
        {Array(3)
          .fill("")
          .map((_, idx) => (
            <li
              key={idx}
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
              {/* Left shimmer: thumbnail + text */}
              <div style={{ display: "flex", alignItems: "center" }}>
                <div
                  className="shimmer"
                  style={{
                    width: "50px",
                    height: "50px",
                    borderRadius: "8px",
                    marginRight: "10px",
                  }}
                ></div>
                <div
                  className="shimmer"
                  style={{ width: "120px", height: "16px", borderRadius: "6px" }}
                ></div>
              </div>

              {/* Right shimmer: price + button */}
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <div
                  className="shimmer"
                  style={{ width: "50px", height: "16px", borderRadius: "6px" }}
                ></div>
                <div
                  className="shimmer"
                  style={{ width: "70px", height: "28px", borderRadius: "6px" }}
                ></div>
              </div>
            </li>
          ))}
      </ul>

      <div
        className="shimmer"
        style={{
          marginTop: "15px",
          height: "20px",
          width: "150px",
          borderRadius: "6px",
        }}
      ></div>
    </div>
  );
};

export default ShimmerCart;
