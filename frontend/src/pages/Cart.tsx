import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useState } from "react";

const Cart = () => {
    const { cartItems, updateQty, removeFromCart, clearCart } = useCart();
    const navigate = useNavigate();
    const [checkingOut, setCheckingOut] = useState(false);

    const total = cartItems.reduce(
        (sum, item) => sum + item.price * item.qty,
        0
    );

    const checkout = async () => {
        setCheckingOut(true);
        try {
            const response = await fetch("/api/orders/checkout", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                credentials: "include",
                body: JSON.stringify({ items: cartItems }),
            });
            const data = await response.json();
            if (!response.ok) throw new Error(data.message ?? "Checkout failed");
            clearCart();
            toast.success("Order placed successfully");
        } catch (error) {
            toast.error(error instanceof Error ? error.message : "Checkout failed");
        } finally {
            setCheckingOut(false);
        }
    };

    if (cartItems.length === 0) {
        return (
            <div className="cart-empty">
                <h2>Your cart is empty 🛒</h2>
                <p>Add some products to see them here.</p>
                <Link to="/products">Browse products</Link>
            </div>
        );
    }

    return (
        <div className="cart-page">
            <button className="back-btn" onClick={() => navigate(-1)}>
                ← Back
            </button>
            <h1>My Cart</h1>

            {cartItems.map((item) => (
                <div key={item.id} className="cart-item">
                    <img src={item.image} alt={item.title} />

                    <div className="cart-info">
                        <h4>{item.title}</h4>
                        <p className="cart-price">₹{item.price.toLocaleString("en-IN", { minimumFractionDigits: 2 })}</p>

                        <div className="cart-actions">
                            <input
                                type="number"
                                min="1"
                                aria-label={`Quantity for ${item.title}`}
                                value={item.qty}
                                onChange={(e) =>
                                    updateQty(item.id, Number(e.target.value))
                                }
                            />

                            <button
                                className="remove-btn"
                                onClick={() => removeFromCart(item.id)}
                            >
                                Remove
                            </button>
                        </div>
                    </div>
                </div>
            ))}

            <div className="cart-summary">
                <div className="cart-total">Total: ₹{total.toLocaleString("en-IN", { minimumFractionDigits: 2 })}</div>
                <button className="checkout-btn" disabled={checkingOut} onClick={checkout}>
                    {checkingOut ? "Processing..." : "Checkout"}
                </button>
            </div>
        </div>
    );
};

export default Cart;
