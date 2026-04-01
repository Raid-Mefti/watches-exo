import React, { useState } from "react";
import "./App.css";
import AddProduct from "./components/AddProduct";
import ProductsList from "./components/ProductsList";

function App() {
    const [currentPage, setCurrentPage] = useState("view");
    const [products, setProducts] = useState([
        {
            id: 1,
            name: "Seamaster Diver 300M",
            description:
                "Professional diving watch with Co-Axial Master Chronometer movement. Featuring a ceramic bezel and helium escape valve, waterproof to 300 meters.",
            price: 5400.0,
            imageUrl: "",
        },
        {
            id: 2,
            name: "Royal Oak Automatic",
            description:
                'Iconic octagonal bezel in stainless steel with "Grande Tapisserie" dial. Luxury sports watch combining elegance and precision.',
            price: 28500.0,
            imageUrl: "",
        },
        {
            id: 3,
            name: "Submariner Date",
            description:
                "The reference among divers' watches. Oyster steel case with Cerachrom bezel insert and Chromalight display for exceptional legibility.",
            price: 14300.0,
            imageUrl: "",
        },
    ]);

    const addProduct = (newProduct) => {
        const productWithId = {
            ...newProduct,
            id: products.length + 1,
        };
        setProducts([...products, productWithId]);
    };

    return (
        <div className="App">
            <header className="header">
                <h1 className="logo">CHRONOS</h1>
                <nav className="nav">
                    <button
                        className={`nav-btn ${currentPage === "add" ? "active" : ""}`}
                        onClick={() => setCurrentPage("add")}
                    >
                        Add Product
                    </button>
                    <button
                        className={`nav-btn ${currentPage === "view" ? "active" : ""}`}
                        onClick={() => setCurrentPage("view")}
                    >
                        View Products
                    </button>
                </nav>
            </header>

            <main className="main-content">
                {currentPage === "add" ? (
                    <AddProduct onAddProduct={addProduct} />
                ) : (
                    <ProductsList products={products} />
                )}
            </main>
        </div>
    );
}

export default App;
