import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Headers from "../components/navbar/Headers";
import CartProducts from "../components/cart/CartProducts";
import { useUser } from "../config/redux/hooks/userHook";
import { useCart } from "../config/redux/hooks/cartHook";
import { deleteCart, updateCart } from "../config/redux/actions/cartAction";
import { formatIDR } from "../utils/format";

const Cart = () => {
  const [selectedIds, setSelectedIds] = useState([]);
  const [refetchKey, setRefetchKey] = useState(Date.now());

  const navigate = useNavigate();
  const { id: userId } = useUser();
  const { data: cartData } = useCart(userId, refetchKey);

  const allSelected =
    Boolean(cartData?.length) && selectedIds.length === cartData.length;

  const handleSelectAll = (checked) => {
    setSelectedIds(checked && cartData ? cartData.map((item) => item.cart_id) : []);
  };

  const handleToggleItem = (cartId) => {
    setSelectedIds((prev) =>
      prev.includes(cartId)
        ? prev.filter((id) => id !== cartId)
        : [...prev, cartId]
    );
  };

  const handleUpdate = (value, cartId) => {
    updateCart({ quantity: value }, cartId).then(() => setRefetchKey(Date.now()));
  };

  const handleDeleteSelected = async () => {
    if (!selectedIds.length) return;
    await Promise.all(selectedIds.map((id) => deleteCart(id)));
    setSelectedIds([]);
    setRefetchKey(Date.now());
  };

  const selectedItems =
    cartData?.filter((item) => selectedIds.includes(item.cart_id)) || [];

  const totalPrice = selectedItems.reduce(
    (acc, item) => acc + item.product_price * item.quantity,
    0
  );

  return (
    <>
      <Headers />
      <main className="container py-4 pb-5">
        <div className="d-flex flex-wrap align-items-baseline justify-content-between mb-4">
          <h1 className="blanja-hero-title h2 font-weight-bold mb-0">My bag</h1>
          <span className="text-muted" style={{ fontSize: "0.9rem" }}>
            {cartData?.length || 0} {cartData?.length === 1 ? "item" : "items"}
          </span>
        </div>

        <div className="row">
          <section className="col-lg-8 mb-4 mb-lg-0">
            <div className="d-flex align-items-center justify-content-between rounded-lg border bg-white px-3 py-2 mb-3">
              <label className="d-flex align-items-center m-0" style={{ cursor: "pointer", gap: "0.75rem" }}>
                <input
                  type="checkbox"
                  checked={allSelected}
                  disabled={!cartData?.length}
                  onChange={(e) => handleSelectAll(e.target.checked)}
                />
                <span className="font-weight-bold" style={{ fontSize: "0.95rem" }}>
                  Select all items{" "}
                  <span className="text-muted font-weight-normal">
                    ({selectedIds.length} selected)
                  </span>
                </span>
              </label>
              <button
                type="button"
                className="btn btn-link text-danger font-weight-bold p-0"
                disabled={!selectedIds.length}
                onClick={handleDeleteSelected}
              >
                Delete
              </button>
            </div>

            {!cartData?.length ? (
              <div className="blanja-hero text-center p-5">
                <h2 className="h5 font-weight-bold mb-2">Your bag is empty</h2>
                <p className="text-muted mb-4">
                  Add items from the store to review them here.
                </p>
                <Link
                  to="/"
                  className="btn btn-danger rounded-pill px-4 py-2 font-weight-bold"
                >
                  Browse products
                </Link>
              </div>
            ) : (
              <div className="d-flex flex-column" style={{ gap: "0.75rem" }}>
                {cartData.map((data) => (
                  <CartProducts
                    key={data.cart_id}
                    data={data}
                    isSelected={selectedIds.includes(data.cart_id)}
                    onToggle={() => handleToggleItem(data.cart_id)}
                    onSetQuantity={(value) => handleUpdate(value, data.cart_id)}
                    onRefetchKey={() => {
                      setSelectedIds((prev) => prev.filter((id) => id !== data.cart_id));
                      setRefetchKey(Date.now());
                    }}
                  />
                ))}
              </div>
            )}
          </section>

          <aside className="col-lg-4">
            <div className="rounded-lg border bg-white p-4">
              <h2 className="h6 font-weight-bold mb-3">Shopping summary</h2>

              {!selectedItems.length ? (
                <p className="text-muted mb-3" style={{ fontSize: "0.9rem" }}>
                  No items selected.
                </p>
              ) : (
                <div className="d-flex flex-column mb-3" style={{ gap: "0.5rem" }}>
                  {selectedItems.map((data) => (
                    <div
                      key={data.cart_id}
                      className="d-flex justify-content-between align-items-baseline"
                      style={{ fontSize: "0.9rem" }}
                    >
                      <span className="text-muted text-truncate pr-2">
                        {data?.product_name}{" "}
                        <small className="text-dark font-weight-bold">
                          ×{data?.quantity}
                        </small>
                      </span>
                      <span className="font-weight-bold text-nowrap">
                        {formatIDR(data?.product_price * data?.quantity)}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              <div className="border-top pt-3 mb-4 d-flex justify-content-between align-items-baseline">
                <span className="text-muted font-weight-bold">Total price</span>
                <span className="h5 font-weight-bold text-danger mb-0">
                  {formatIDR(totalPrice)}
                </span>
              </div>

              <button
                type="button"
                className="btn btn-danger rounded-pill w-100 py-2 font-weight-bold"
                disabled={!selectedItems.length}
                onClick={() => navigate("/checkout")}
              >
                Buy
              </button>
            </div>
          </aside>
        </div>
      </main>
    </>
  );
};

export default Cart;
