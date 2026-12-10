import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import toast from "react-hot-toast";
import type { Product } from "../types";
import { apiGet } from "../lib/api";
import { useAuth } from "../context/AuthContext";

const ProductDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const { isLoggedIn } = useAuth();
    const { addToCart } = useCart();
    const [added, setAdded] = useState(false);

    useEffect(() => {
        const controller = new AbortController();
        apiGet<Product>(`https://fakestoreapi.com/products/${id}`, controller.signal)
            .then(setProduct)
            .catch((requestError: unknown) => {
                if (requestError instanceof DOMException && requestError.name === "AbortError") return;
                setError(requestError instanceof Error ? requestError.message : "Unable to load product");
            })
            .finally(() => setLoading(false));
        return () => controller.abort();
    }, [id]);

    if (loading) {
        return <p style={{ padding: "24px" }}>Loading product...</p>;
    }

    if (error) {
        return <div className="page-state page-error"><h2>Could not load product</h2><p>{error}</p></div>;
    }

    if (!product) {
        return <div className="page-state"><h2>Product not found</h2></div>;
    }

    return (
        <div className="product-details-wrapper">

            <button className="back-btn" onClick={() => navigate(-1)}>
                ← Back to products
            </button>
            <div className="breadcrumbs">
                <span onClick={() => navigate("/products")}>Products</span>
                <span> / </span>
                <span>{product.title}</span>
            </div>


            <div className="product-details">
                <div className="details-image">
                    <img src={product.image} alt={product.title} />
                </div>

                <div className="details-info">
                    <h1>{product.title}</h1>
                    <span className="details-category">{product.category}</span>
                    {product.rating && (
                        <p className="details-rating">
                            <span aria-hidden="true">★</span> {product.rating.rate.toFixed(1)}
                            <span>({product.rating.count} reviews)</span>
                        </p>
                    )}
                    <p className="details-price">₹{product.price.toLocaleString("en-IN", { minimumFractionDigits: 2 })}</p>
                    <p className="details-desc">{product.description}</p>
                    <div className="details-perks">
                        <span>✓ Quality checked</span>
                        <span>✓ Easy checkout</span>
                    </div>

                    <button
                        className="add-btn"
                        onClick={() => {
                            if (!isLoggedIn) {
                                toast.error("Please login to continue");
                                navigate("/login", { state: { from: `/products/${id}` } });
                                return;
                            }

                            if (!added) {
                                addToCart(product);
                                setAdded(true);
                                toast.success("Added to cart");
                            } else {
                                navigate("/cart");
                            }
                        }}
                    >
                        {added ? "Go to Cart" : "Add to Cart"}
                    </button>




                </div>
            </div>
        </div>
    );
};

export default ProductDetails;
