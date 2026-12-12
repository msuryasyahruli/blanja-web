import React, { useState } from "react";
import PlusIcon from "../../assets/image/plus.png";
import MinIcon from "../../assets/image/min.png";
import { deleteCart } from "../../config/redux/actions/cartAction";
import { formatIDR } from "../../utils/format";

const CartProducts = ({ data, isSelected, onToggle, onSetQuantity, onRefetchKey }) => {
  const [quantity, setQuantity] = useState(data?.quantity || 1);

  const handleSetQuantity = (nextQuantity) => {
    setQuantity(nextQuantity);
    onSetQuantity(nextQuantity);
  };

  const handleDelete = async (id) => {
    await deleteCart(id);
    onRefetchKey();
  };

  return (
    <article className="rounded-lg border bg-white p-3">
      <div className="d-flex align-items-center justify-content-between flex-wrap" style={{ gap: "1rem" }}>
        <div className="d-flex align-items-center" style={{ gap: "0.75rem", minWidth: 0, flex: "1 1 240px" }}>
          <input
            type="checkbox"
            checked={Boolean(isSelected)}
            onChange={onToggle}
            aria-label={`Select ${data?.product_name}`}
          />
          <img
            src={data?.product_thumbnail}
            alt={data?.product_name || "Product"}
            className="rounded border"
            style={{ width: 72, height: 72, objectFit: "cover", flexShrink: 0 }}
          />
          <div style={{ minWidth: 0 }}>
            <h3 className="h6 font-weight-bold mb-1 text-truncate">
              {data?.product_name}
            </h3>
            <p className="text-danger mb-0" style={{ fontSize: "0.85rem" }}>
              {data?.store_name}
            </p>
            {data?.picked_variant && (
              <p className="text-muted mb-0" style={{ fontSize: "0.8rem" }}>
                Variant: {data.picked_variant}
              </p>
            )}
          </div>
        </div>

        <div className="d-flex align-items-center justify-content-between" style={{ gap: "1.25rem" }}>
          <div className="d-flex align-items-center">
            <button
              type="button"
              className="btn btn-light border rounded-circle d-flex align-items-center justify-content-center"
              style={{ width: 32, height: 32 }}
              onClick={() => handleSetQuantity(Math.max(quantity - 1, 1))}
              disabled={quantity <= 1}
              aria-label="Decrease quantity"
            >
              <img src={MinIcon} alt="" />
            </button>
            <span className="font-weight-bold mx-3">{quantity}</span>
            <button
              type="button"
              className="btn btn-light border rounded-circle d-flex align-items-center justify-content-center"
              style={{ width: 32, height: 32 }}
              onClick={() => handleSetQuantity(Math.min(quantity + 1, 10))}
              disabled={quantity >= 10}
              aria-label="Increase quantity"
            >
              <img src={PlusIcon} alt="" />
            </button>
          </div>

          <div className="text-right">
            <div className="font-weight-bold text-nowrap">
              {formatIDR(data?.product_price * quantity)}
            </div>
            <button
              type="button"
              className="btn btn-link text-danger p-0"
              style={{ fontSize: "0.85rem" }}
              onClick={() => handleDelete(data?.cart_id)}
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};

export default CartProducts;
