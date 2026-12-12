import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Ratings from "../components/detail/Ratings";
import Headers from "../components/navbar/Headers";
import { useUser } from "../config/redux/hooks/userHook";
import { useDetailProduct } from "../config/redux/hooks/productHook";
import { postCart } from "../config/redux/actions/cartAction";
import { getToken } from "../config/storage";
import { formatIDR } from "../utils/format";

import PlusIcon from "../assets/image/plus.png";
import MinIcon from "../assets/image/min.png";
import StarIcon from "../assets/image/Rating 5 stars.png";

const Detail = () => {
  const token = getToken();
  const navigate = useNavigate();
  const { id } = useParams();
  const { id: userId } = useUser();
  const { data: detailProduct, isLoading } = useDetailProduct(id);

  const [loading, setLoading] = useState(false);
  const [payload, setPayload] = useState({
    product_id: id,
    user_id: userId,
    quantity: 1,
    picked_variant: "",
  });

  const handleAddBag = async () => {
    setLoading(true);
    await postCart(payload).finally(() => setLoading(false));
  };

  const variantColors =
    detailProduct?.product_variants &&
    detailProduct.product_variants.split(",").map((color) => color.trim());

  return (
    <>
      <Headers />
      {isLoading ? (
        <main className="container py-5">
          <div className="row">
            <div className="col-md-5 mb-4">
              <div
                className="blanja-skeleton rounded-lg"
                style={{ aspectRatio: "1/1" }}
              />
            </div>
            <div className="col-md-7">
              <div
                className="blanja-skeleton rounded mb-3"
                style={{ height: 32, width: "65%" }}
              />
              <div
                className="blanja-skeleton rounded mb-4"
                style={{ height: 24, width: "35%" }}
              />
              <div
                className="blanja-skeleton rounded"
                style={{ height: 48, width: "50%" }}
              />
            </div>
          </div>
        </main>
      ) : (
        <main className="container py-4 pb-5">
          <section className="row align-items-start mb-5">
            <div className="col-md-5 col-lg-5 mb-4 mb-md-0">
              <div className="rounded-lg overflow-hidden border bg-white shadow-sm">
                <img
                  src={detailProduct?.product_thumbnail}
                  alt={detailProduct?.product_name || "Product"}
                  crossOrigin="anonymous"
                  className="w-100"
                  style={{ aspectRatio: "1/1", objectFit: "cover" }}
                />
              </div>
            </div>

            <div className="col-md-7 col-lg-7 pl-md-4">
              <p className="text-muted mb-1 font-weight-bold">
                {detailProduct?.store_name}
              </p>
              <h1 className="blanja-hero-title h2 font-weight-bold mb-2">
                {detailProduct?.product_name}
              </h1>
              <div className="mb-3">
                <img
                  src={StarIcon}
                  alt="5 star rating"
                  style={{ height: 16 }}
                />
              </div>

              <div className="py-3 border-top border-bottom mb-4">
                <span
                  className="text-muted d-block mb-1"
                  style={{ fontSize: "0.85rem" }}
                >
                  Price
                </span>
                <span className="h2 font-weight-bold text-danger mb-0">
                  {formatIDR(detailProduct?.product_price)}
                </span>
              </div>

              {variantColors?.length > 0 && (
                <div className="mb-4">
                  <h6 className="font-weight-bold mb-2">Color</h6>
                  <div className="d-flex flex-wrap" style={{ gap: "0.5rem" }}>
                    {variantColors.map((item, i) => {
                      const isSelected = payload.picked_variant === item;
                      return (
                        <label
                          key={i}
                          className="m-0"
                          style={{ cursor: "pointer" }}
                        >
                          <input
                            type="radio"
                            name="product_variant"
                            value={item}
                            className="d-none"
                            onChange={(e) =>
                              setPayload((prev) => ({
                                ...prev,
                                picked_variant: e.target.value,
                              }))
                            }
                          />
                          <span
                            className="rounded-circle d-inline-block shadow-sm"
                            style={{
                              width: 34,
                              height: 34,
                              backgroundColor: item,
                              outline: isSelected
                                ? "2px solid #db3022"
                                : "1px solid #d4d4d8",
                              outlineOffset: 2,
                            }}
                          />
                        </label>
                      );
                    })}
                  </div>
                </div>
              )}

              <div
                className="d-flex flex-wrap align-items-center mb-4"
                style={{ gap: "2rem" }}
              >
                <div>
                  <h6 className="font-weight-bold mb-2">Quantity</h6>
                  <div className="d-flex align-items-center">
                    <button
                      type="button"
                      className="btn btn-light rounded-circle border d-flex align-items-center justify-content-center"
                      style={{ width: 36, height: 36 }}
                      onClick={() =>
                        setPayload((prev) => ({
                          ...prev,
                          quantity: Math.max(1, prev.quantity - 1),
                        }))
                      }
                      disabled={payload.quantity <= 1}
                    >
                      <img src={MinIcon} alt="Decrease quantity" />
                    </button>
                    <span className="font-weight-bold mx-3">
                      {payload.quantity}
                    </span>
                    <button
                      type="button"
                      className="btn btn-light rounded-circle border d-flex align-items-center justify-content-center"
                      style={{ width: 36, height: 36 }}
                      onClick={() =>
                        setPayload((prev) => ({
                          ...prev,
                          quantity: prev.quantity + 1,
                        }))
                      }
                      disabled={
                        payload.quantity >= detailProduct?.product_stock
                      }
                    >
                      <img src={PlusIcon} alt="Increase quantity" />
                    </button>
                  </div>
                </div>

                <div>
                  <h6 className="font-weight-bold mb-2">Stock</h6>
                  <span className="badge badge-success px-3 py-2 rounded-pill">
                    {detailProduct?.product_stock ?? 0} available
                  </span>
                </div>
              </div>

              {token ? (
                <div className="row mx-n2">
                  <div className="col-6 p-2">
                    <button
                      type="button"
                      className="btn btn-outline-dark rounded-pill w-100 py-2 font-weight-bold"
                      disabled={loading}
                      onClick={handleAddBag}
                    >
                      {loading ? (
                        <span className="spinner-border spinner-border-sm" />
                      ) : (
                        "Add bag"
                      )}
                    </button>
                  </div>
                  <div className="col-6 p-2">
                    <button
                      type="button"
                      className="btn btn-danger rounded-pill w-100 py-2 font-weight-bold"
                      disabled={loading}
                    >
                      {loading ? (
                        <span className="spinner-border spinner-border-sm" />
                      ) : (
                        "Buy now"
                      )}
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  className="btn btn-danger rounded-pill w-100 py-2 font-weight-bold"
                  onClick={() => navigate("/login")}
                >
                  Login to buy
                </button>
              )}
            </div>
          </section>

          <section className="blanja-hero p-4 mb-5">
            <h4 className="font-weight-bold mb-3">Product information</h4>
            <div className="mb-3">
              <h6 className="font-weight-bold mb-1">Condition</h6>
              <span className="text-danger font-weight-bold">New</span>
            </div>
            <div>
              <h6 className="font-weight-bold mb-1">Description</h6>
              <p
                className="text-muted mb-0"
                style={{ maxWidth: "68ch", lineHeight: 1.65 }}
              >
                {detailProduct?.product_description}
              </p>
            </div>
          </section>

          <section className="mb-5">
            <h4 className="font-weight-bold mb-3">Product review</h4>
            <Ratings />
          </section>
        </main>
      )}
    </>
  );
};

export default Detail;
