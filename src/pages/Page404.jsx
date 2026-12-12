import React from "react";
import { Link, useNavigate } from "react-router-dom";
import Headers from "../components/navbar/Headers";

const Page404 = () => {
  const navigate = useNavigate();

  return (
    <>
      <Headers />
      <main className="container py-5">
        <section
          className="blanja-hero mx-auto text-center p-5 my-4"
          style={{ maxWidth: 640 }}
        >
          <p
            className="font-weight-bold text-danger mb-2"
            style={{ fontSize: "clamp(4rem, 10vw, 6.5rem)", lineHeight: 1, letterSpacing: "-0.04em" }}
          >
            404
          </p>
          <h1 className="blanja-hero-title h2 font-weight-bold mb-3">
            Page not found
          </h1>
          <p className="text-muted mx-auto mb-4" style={{ maxWidth: "40ch" }}>
            The link you followed may be broken, or the page may have been
            removed.
          </p>
          <div className="d-flex flex-wrap justify-content-center" style={{ gap: "0.75rem" }}>
            <Link
              to="/"
              className="btn btn-danger rounded-pill px-4 py-2 font-weight-bold"
            >
              Back to Home
            </Link>
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="btn btn-outline-secondary rounded-pill px-4 py-2 font-weight-bold"
            >
              Go Back
            </button>
          </div>
        </section>
      </main>
    </>
  );
};

export default Page404;
