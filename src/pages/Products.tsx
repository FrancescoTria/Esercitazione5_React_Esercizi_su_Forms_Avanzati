import { useProducts } from "../components/ProductsContext";

export default function Products() {
  const { products, loading, error, refetch } = useProducts();

  if (loading) {
    return (
      <div style={{ padding: 16, color: "#fff" }}>
        <span>Loading products…</span>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ padding: 16, color: "#fff" }}>
        <p>Errore: {error}</p>
        <button className="btn btn--cta" onClick={refetch}>
          Riprova
        </button>
      </div>
    );
  }

  return (
    <div style={{ padding: 16, color: "#fff" }}>
      <h2 style={{ marginTop: 0 }}>Products</h2>
      <ul
        style={{
          listStyle: "none",
          padding: 0,
          margin: 0,
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
          gap: 16,
        }}
      >
        {products.map((p) => (
          <li
            key={p.id}
            style={{
              border: "1px solid #444",
              borderRadius: 8,
              padding: 12,
              background: "#222",
            }}
          >
            <img
              src={p.image}
              alt={p.title}
              style={{
                width: "100%",
                height: 160,
                objectFit: "contain",
                background: "#111",
                borderRadius: 6,
              }}
            />
            <h4 style={{ margin: "8px 0 4px" }}>{p.title}</h4>
            <div style={{ opacity: 0.8, fontSize: 12 }}>{p.category}</div>
            <div style={{ marginTop: 8, fontWeight: 700 }}>
              $ {p.price.toFixed(2)}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
