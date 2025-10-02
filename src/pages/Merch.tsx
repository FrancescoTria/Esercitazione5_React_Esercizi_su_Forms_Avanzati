import React, { useEffect, useMemo, useState } from "react";
import { useProducts } from "../components/ProductsContext";

export default function Merch() {
  const { products, loading, error, refetch } = useProducts();

  // Filtri esistenti
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");

  // Nuovo form "inserisci merchandising"
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState<number | "">("");
  const [cats, setCats] = useState<string[]>([]);
  const merchCategories = ["t-shirt", "mug", "poster"] as const;

  // Upload immagine + anteprima
  const [image, setImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [fileKey, setFileKey] = useState(0); // per resettare l'input file

  useEffect(() => {
    if (!image) {
      setImagePreview(null);
      return;
    }
    const url = URL.createObjectURL(image);
    setImagePreview(url);
    return () => URL.revokeObjectURL(url);
  }, [image]);

  const categories = useMemo(() => {
    const set = new Set<string>(
      products.map((p: any) => p.category).filter(Boolean)
    );
    return ["all", ...Array.from(set).sort()];
  }, [products]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p: any) => {
      const titleMatch = p.title?.toLowerCase().includes(q);
      const catOk = category === "all" || p.category === category;
      return (q ? titleMatch : true) && catOk;
    });
  }, [products, query, category]);

  function handleMerchSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    console.log({
      title,
      price: price === "" ? null : Number(price),
      categories: cats,
      imageFileName: image?.name ?? null,
      imageType: image?.type ?? null,
      imageSize: image?.size ?? null,
    });

    // Reset “igienico”
    setTitle("");
    setPrice("");
    setCats([]);
    setImage(null);
    setImagePreview(null);
    setFileKey((k) => k + 1); // forza reset dell'input file
  }

  function handleImageChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0] ?? null;
    setImage(file);
  }

  const canSubmit =
    !!title.trim() && price !== "" && cats.length > 0 && !!image;

  if (loading) return <div style={{ padding: "1rem" }}>Caricamento…</div>;
  if (error)
    return (
      <div style={{ padding: "1rem", color: "#ffffff" }}>
        Errore: {String(error)}
      </div>
    );

  return (
    <div style={{ maxWidth: 1024, margin: "2rem auto", padding: "0 1rem" }}>
      <header
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: "1rem",
        }}
      >
        <h2 style={{ color: "#ffffff", margin: 0 }}>Merch</h2>
        <button
          onClick={refetch}
          type="button"
          style={{
            padding: ".4rem .8rem",
            borderRadius: 6,
            border: "1px solid #ccc",
          }}
        >
          Aggiorna
        </button>
      </header>

      {/* Barra filtri */}
      <div
        style={{
          display: "flex",
          gap: ".75rem",
          marginBottom: "1rem",
          flexWrap: "wrap",
        }}
      >
        <input
          type="search"
          placeholder="Cerca per titolo…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{ flex: "1 1 260px", minWidth: 240, padding: ".5rem" }}
          aria-label="Cerca prodotti per titolo"
        />
        <select
          aria-label="Filtra per categoria"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={{ flex: "0 0 200px", padding: ".5rem" }}
        >
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      {/* Griglia prodotti */}
      <ul
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
          gap: "1rem",
          listStyle: "none",
          padding: 0,
          margin: 0,
        }}
      >
        {filtered.map((p: any) => (
          <li
            key={p.id ?? p.title}
            style={{
              border: "1px solid #2a2a2a",
              padding: ".75rem",
              borderRadius: 8,
            }}
          >
            {p.image || p.thumbnail ? (
              <img
                src={p.image ?? p.thumbnail}
                alt={p.title}
                style={{
                  width: "100%",
                  aspectRatio: "1/1",
                  objectFit: "cover",
                  background: "#111",
                  borderRadius: 6,
                }}
              />
            ) : (
              <div
                style={{
                  width: "100%",
                  aspectRatio: "1/1",
                  background: "#111",
                  borderRadius: 6,
                }}
              />
            )}
            <h4 style={{ color: "#ffffff", margin: "8px 0 4px" }}>{p.title}</h4>
            <div style={{ color: "#ffffff", opacity: 0.8, fontSize: 12 }}>
              {p.category ?? "misc"}
            </div>
            <div style={{ color: "#ffffff", marginTop: 8, fontWeight: 700 }}>
              $ {Number(p.price).toFixed(2)}
            </div>
          </li>
        ))}
      </ul>

      <hr style={{ margin: "2rem 0", opacity: 0.35 }} />

      {/* Form inserimento (fake) + upload con anteprima */}
      <section
        aria-labelledby="new-merch-title"
        style={{
          marginBottom: "2rem",
          maxWidth: 1024,
          margin: "2rem auto",
          padding: "0 1rem",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <h3
          id="new-merch-title"
          style={{ color: "#ffffff", marginBottom: ".75rem" }}
        >
          Inserisci nuovo merchandising
        </h3>

        <form
          onSubmit={handleMerchSubmit}
          noValidate
          style={{ display: "grid", gap: "0.75rem", maxWidth: 520 }}
        >
          <div>
            <label
              htmlFor="m-title"
              style={{ color: "#ffffff", display: "block", fontWeight: 600 }}
            >
              Titolo
            </label>
            <input
              id="m-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Es. Maglia edizione limitata"
              required
              style={{ width: "100%", padding: ".5rem" }}
            />
          </div>

          <div>
            <label
              htmlFor="m-price"
              style={{ color: "#ffffff", display: "block", fontWeight: 600 }}
            >
              Prezzo
            </label>
            <input
              id="m-price"
              type="number"
              inputMode="decimal"
              step="0.01"
              min="0"
              value={price}
              onChange={(e) =>
                setPrice(e.target.value === "" ? "" : Number(e.target.value))
              }
              placeholder="Es. 19.99"
              required
              style={{ width: "100%", padding: ".5rem" }}
            />
          </div>

          <div>
            <label
              htmlFor="m-cats"
              style={{ color: "#ffffff", display: "block", fontWeight: 600 }}
            >
              Categorie
            </label>
            <select
              id="m-cats"
              multiple
              value={cats}
              onChange={(e) =>
                setCats(
                  Array.from(e.target.selectedOptions).map((o) => o.value)
                )
              }
              size={merchCategories.length}
              style={{ width: "100%", padding: ".5rem" }}
              aria-describedby="m-cats-help"
            >
              {merchCategories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <small id="m-cats-help" style={{ color: "#ffffff", opacity: 0.8 }}>
              Usa Ctrl/Cmd per selezionare più categorie.
            </small>
          </div>

          <div>
            <label
              htmlFor="m-image"
              style={{ color: "#ffffff", display: "block", fontWeight: 600 }}
            >
              Immagine (upload)
            </label>
            <input
              key={fileKey}
              id="m-image"
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              required
              style={{ width: "100%", color: "#ffffff" }}
            />
            <small style={{ color: "#ffffff", opacity: 0.8 }}>
              Verrà mostrata un’anteprima qui sotto e il nome file verrà inviato
              in console.
            </small>
          </div>

          <button
            type="submit"
            disabled={!canSubmit}
            aria-disabled={!canSubmit}
            style={{
              padding: ".6rem 1rem",
              fontWeight: 700,
              borderRadius: 8,
              border: "1px solid #ccc",
              cursor: canSubmit ? "pointer" : "not-allowed",
              opacity: canSubmit ? 1 : 0.6,
            }}
          >
            Inserisci
          </button>
        </form>

        {/* Anteprima immagine sotto al form */}
        {imagePreview && (
          <div style={{ marginTop: "1rem" }}>
            <h4 style={{ color: "#ffffff", marginBottom: ".5rem" }}>
              Anteprima immagine
            </h4>
            <img
              src={imagePreview}
              alt={image?.name ?? "Anteprima immagine"}
              style={{
                maxWidth: "100%",
                width: 320,
                aspectRatio: "1/1",
                objectFit: "cover",
                borderRadius: 8,
                border: "1px solid #2a2a2a",
                color: "#ffffff",
              }}
            />
            <div
              style={{
                color: "#ffffff",
                marginTop: ".5rem",
                fontSize: ".9rem",
                opacity: 0.85,
              }}
            >
              {image?.name} {image?.type ? `• ${image.type}` : ""}{" "}
              {image?.size ? `• ${Math.round(image.size / 1024)} KB` : ""}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
