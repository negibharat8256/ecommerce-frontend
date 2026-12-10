import { Link, useNavigate } from "react-router-dom";
import { useWishlist } from "../context/WishlistContext";
import toast from "react-hot-toast";
import type { Product } from "../types";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

const ProductCard = ({ product }: { product: Product }) => {
    const { wishlist, addToWishlist, removeFromWishlist } = useWishlist();
    const { isLoggedIn } = useAuth();
    const { addToCart } = useCart();
    const navigate = useNavigate();

    const isWishlisted = wishlist.some(
        (item) => item.id === product.id
    );

    const handleWishlist = () => {
        if (!isLoggedIn) {
            toast.error("Please login to continue");
            navigate("/login", { state: { from: "/products" } });
            return;
        }

        if (isWishlisted) {
            removeFromWishlist(product.id);
            toast.success("Removed from wishlist");
        } else {
            addToWishlist(product);
            toast.success("Added to wishlist");
        }
    };

    const handleAddToCart = () => {
        if (!isLoggedIn) {
            toast.error("Please login to add items to your cart");
            navigate("/login", { state: { from: "/products" } });
            return;
        }

        addToCart(product);
        toast.success("Added to your cart");
    };

    return (
        <article className="product-card">
            <div className="product-image-wrap">
                <Link to={`/products/${product.id}`} className="product-image-link" aria-label={`View ${product.title}`}>
                    <img src={product.image} alt={product.title} loading="lazy" />
                </Link>
                <span className="product-category">{product.category}</span>
                <button
                    className={`wishlist-btn ${isWishlisted ? "active" : ""}`}
                    onClick={handleWishlist}
                    aria-label={isWishlisted ? `Remove ${product.title} from wishlist` : `Add ${product.title} to wishlist`}
                    aria-pressed={isWishlisted}
                >
                    {isWishlisted ? "♥" : "♡"}
                </button>
            </div>
            <div className="product-card-content">
                <Link to={`/products/${product.id}`} className="product-title-link">
                    <h2>{product.title}</h2>
                </Link>
                {product.rating && (
                    <p className="product-rating" aria-label={`${product.rating.rate} out of 5 stars`}>
                        <span aria-hidden="true">★</span> {product.rating.rate.toFixed(1)}
                        <span className="rating-count">({product.rating.count} reviews)</span>
                    </p>
                )}
                <div className="product-card-footer">
                    <p className="price">₹{product.price.toLocaleString("en-IN", { minimumFractionDigits: 2 })}</p>
                    <button className="quick-add-btn" onClick={handleAddToCart} aria-label={`Add ${product.title} to cart`}>
                        Add to cart <span aria-hidden="true">+</span>
                    </button>
                </div>
            </div>
        </article>
    );
};

export default ProductCard;
