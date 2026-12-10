import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { CartProvider, useCart } from "../context/CartContext";

const product = {
  id: 1,
  title: "Test product",
  price: 10,
  description: "Description",
  category: "test",
  image: "test.png",
};

function CartHarness() {
  const { cartItems, addToCart, updateQty } = useCart();
  return (
    <>
      <span>{cartItems[0]?.qty ?? 0}</span>
      <button onClick={() => addToCart(product)}>Add</button>
      <button onClick={() => updateQty(1, 0)}>Remove by quantity</button>
    </>
  );
}

describe("cart state", () => {
  it("adds a product and removes it when quantity becomes invalid", async () => {
    localStorage.clear();
    const user = userEvent.setup();
    render(<CartProvider><CartHarness /></CartProvider>);

    await user.click(screen.getByRole("button", { name: "Add" }));
    expect(screen.getByText("1")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Remove by quantity" }));
    expect(screen.getByText("0")).toBeInTheDocument();
  });
});
