import React from "react";
import { useSelector } from "react-redux";

const Header = ({ setActivePage }) => {
    const { items } = useSelector((state) => state.cart);
    return (
        <nav
            style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "10px 20px",
                color: "#2c3e50",
                backgroundColor: "#fff",
                boxShadow: "0 4px 8px 0 rgba(0, 0, 0, 0.2)",
            }}
        >
            <ul
                style={{
                    display: "flex",
                    alignItems: "center",
                    listStyle: "none",
                    margin: 0,
                    padding: 0,
                    width: "100%",
                }}
            >
                <li className="logo" style={{ flex: 1 }}>
                    <img
                        src="https://ihiapps.com/resources/assets/images/logo/infohub_logo.png"
                        alt="infohub_logo"
                        onClick={() => setActivePage("home")}
                        style={{ height: "50px", cursor: "pointer" }}
                    />
                </li>
                <li
                    style={{ marginRight: "20px", cursor: "pointer" }}
                    onClick={() => setActivePage("home")}
                >
                    Home
                </li>
                <li
                    style={{ cursor: "pointer" }}
                    onClick={() => setActivePage("cart")}
                >
                    Cart<span
                        style={{
                            backgroundColor: "#e74c3c",   // red badge
                            color: "white",
                            fontSize: "12px",
                            fontWeight: "bold",
                            borderRadius: "50%",          // circle
                            padding: "4px 7px",
                            marginLeft: "6px",
                            display: items?.length ? "inline-block" : "none", // hide when empty
                            minWidth: "20px",
                            textAlign: "center",
                        }}
                    >
                        {items?.length}
                    </span>

                </li>
            </ul>
        </nav>
    );
};

export default Header;
