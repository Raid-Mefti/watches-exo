import React, { useState } from "react";
import "./AddProduct.css";

const AddProduct = ({ onAddProduct }) => {
    const [formData, setFormData] = useState({
        name: "",
        description: "",
        price: "",
        imageUrl: "",
    });

    const [errors, setErrors] = useState({});
    const [successMessage, setSuccessMessage] = useState("");

    const validateForm = () => {
        const newErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = "Product name is required";
        }

        if (!formData.description.trim()) {
            newErrors.description = "Description is required";
        }

        if (!formData.price) {
            newErrors.price = "Price is required";
        } else if (isNaN(formData.price) || parseFloat(formData.price) <= 0) {
            newErrors.price = "Price must be a positive number";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
        // Clear error when user starts typing
        if (errors[name]) {
            setErrors((prev) => ({
                ...prev,
                [name]: "",
            }));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (validateForm()) {
            onAddProduct({
                name: formData.name.trim(),
                description: formData.description.trim(),
                price: parseFloat(formData.price),
                imageUrl: formData.imageUrl.trim(),
            });

            setSuccessMessage("Product added successfully!");
            setFormData({
                name: "",
                description: "",
                price: "",
                imageUrl: "",
            });

            setTimeout(() => {
                setSuccessMessage("");
            }, 3000);
        }
    };

    return (
        <div className="add-product-container">
            <div className="add-product-card">
                <h2 className="form-title">Add New Timepiece</h2>
                <p className="form-subtitle">
                    Expand your collection with excellence
                </p>

                {successMessage && (
                    <div className="success-message">{successMessage}</div>
                )}

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="name">Product Name</label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="e.g., Seamaster Professional 300M"
                            className={errors.name ? "error" : ""}
                        />
                        {errors.name && (
                            <span className="error-message">{errors.name}</span>
                        )}
                    </div>

                    <div className="form-group">
                        <label htmlFor="description">Description</label>
                        <textarea
                            id="description"
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Enter a detailed description of the product"
                            rows="4"
                            className={errors.description ? "error" : ""}
                        />
                        {errors.description && (
                            <span className="error-message">
                                {errors.description}
                            </span>
                        )}
                    </div>

                    <div className="form-group">
                        <label htmlFor="price">Price</label>
                        <input
                            type="text"
                            id="price"
                            name="price"
                            value={formData.price}
                            onChange={handleChange}
                            placeholder="e.g., 199.99"
                            className={errors.price ? "error" : ""}
                        />
                        {errors.price && (
                            <span className="error-message">
                                {errors.price}
                            </span>
                        )}
                    </div>

                    <div className="form-group">
                        <label htmlFor="imageUrl">Image URL</label>
                        <input
                            type="text"
                            id="imageUrl"
                            name="imageUrl"
                            value={formData.imageUrl}
                            onChange={handleChange}
                            placeholder="https://example.com/watch-image.jpg"
                        />
                    </div>

                    <button type="submit" className="submit-btn">
                        Add Product
                    </button>
                </form>
            </div>
        </div>
    );
};

export default AddProduct;
