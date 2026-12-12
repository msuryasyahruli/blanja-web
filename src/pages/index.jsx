import React from "react";
import { useNavigate } from "react-router-dom";
import Headers from "../components/navbar/Headers";
import { useCategories } from "../config/redux/hooks/categoryHook";
import { useProducts } from "../config/redux/hooks/productHook";
import { formatIDR } from "../utils/format";

import Trend2025Banner from "../assets/image/trend 2020.png";
import BlackEditionBanner from "../assets/image/black edition.png";
import StarsIcon from "../assets/image/Rating 5 stars.png";

const ProductGrid = ({ products, isLoading, onSelect }) => {
  if (isLoading) {
    return (
      <div className="row mx-n2 mb-5">
        {Array.from({ length: 4 }).map((_, idx) => (
          <div key={idx} className="col-md-3 col-sm-4 col-6 p-2">
            <div className="card rounded border-0 shadow-sm p-2">
              <div
                className="blanja-skeleton rounded mb-2"
                style={{ aspectRatio: "4/3" }}
              />
              <div className="blanja-skeleton rounded mb-1" style={{ height: 16, width: "80%" }} />
              <div className="blanja-skeleton rounded" style={{ height: 14, width: "50%" }} />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (!products || products.length === 0) {
    return (
      <p className="text-muted py-4 mb-5">
        No products available right now. Check back soon.
      </p>
    );
  }

  return (
    <div className="row mx-n2 mb-5">
      {products.map((data) => (
        <div key={data.product_id} className="col-md-3 col-sm-4 col-6 p-2">
          <div
            role="button"
            tabIndex={0}
            className="card h-100 rounded-lg bg-white shadow-sm btn-card overflow-hidden"
            onClick={() => onSelect(data.product_id)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onSelect(data.product_id);
              }
            }}
          >
            <div className="overflow-hidden">
              <img
                className="card-img-top w-100"
                src={data.product_thumbnail}
                alt={data.product_name}
                style={{ objectFit: "cover", aspectRatio: "4/3" }}
              />
            </div>
            <div className="p-2 p-md-3 d-flex flex-column justify-content-between flex-grow-1">
              <div>
                <h6 className="card-title font-weight-bold text-dark mb-1 text-truncate">
                  {data.product_name}
                </h6>
                <p className="text-danger font-weight-bold mb-1">
                  {formatIDR(data.product_price)}
                </p>
              </div>
              <div>
                <p className="card-text mb-1 text-truncate">
                  <small className="text-muted">{data.store_name}</small>
                </p>
                <img src={StarsIcon} alt="5 star rating" style={{ height: 14 }} />
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

const Home = () => {
  const navigate = useNavigate();
  const { data: categories } = useCategories();
  const { data: products, isLoading } = useProducts({ page: 1, limit: 12 });

  const handleSelectProduct = (id) => navigate(`/detail/${id}`);

  return (
    <>
      <Headers />

      <main className="pb-5">
        <div className="container">
          {/* Editorial Hero */}
          <section className="blanja-hero my-4 p-4 p-md-5">
            <div className="row align-items-center">
              <div className="col-lg-6 mb-4 mb-lg-0">
                <h1 className="blanja-hero-title font-weight-bold display-4 mb-3">
                  Clothes from local stores across Indonesia.
                </h1>
                <p className="text-muted mb-4" style={{ maxWidth: "44ch" }}>
                  Browse new arrivals, compare prices in IDR, and order
                  directly from sellers.
                </p>
                <a
                  href="#new-arrivals"
                  className="btn btn-danger rounded-pill px-4 py-2 font-weight-bold"
                >
                  Shop New Arrivals
                </a>
              </div>
              <div className="col-lg-6">
                <div className="row mx-n2">
                  <div className="col-6 px-2">
                    <img
                      src={Trend2025Banner}
                      alt="Trend 2025 collection"
                      className="w-100 rounded-lg shadow-sm"
                      style={{ aspectRatio: "4/5", objectFit: "cover" }}
                    />
                  </div>
                  <div className="col-6 px-2 pt-4">
                    <img
                      src={BlackEditionBanner}
                      alt="Black Edition collection"
                      className="w-100 rounded-lg shadow-sm"
                      style={{ aspectRatio: "4/5", objectFit: "cover" }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Categories */}
          <section className="my-5">
            <div className="d-flex flex-wrap align-items-baseline justify-content-between mb-3">
              <div>
                <h2 className="font-weight-bold mb-1">Category</h2>
                <p className="text-muted mb-0">What are you currently looking for</p>
              </div>
            </div>
            <div className="d-flex flex-wrap gap-2" style={{ gap: "0.5rem" }}>
              {(categories || []).map((item, i) => (
                <span key={item.category_id || i} className="blanja-category-pill">
                  {item.category_name}
                </span>
              ))}
            </div>
          </section>

          {/* New Arrivals */}
          <section id="new-arrivals" className="mt-5">
            <h2 className="font-weight-bold mb-1">New</h2>
            <p className="text-muted mb-3">You’ve never seen it before!</p>
            <ProductGrid
              products={products}
              isLoading={isLoading}
              onSelect={handleSelectProduct}
            />
          </section>

          {/* Popular */}
          <section className="mt-4">
            <h2 className="font-weight-bold mb-1">Popular</h2>
            <p className="text-muted mb-3">
              Find clothes that are trending recently
            </p>
            <ProductGrid
              products={products}
              isLoading={isLoading}
              onSelect={handleSelectProduct}
            />
          </section>
        </div>
      </main>
    </>
  );
};

export default Home;
