import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

type ProductDetails = {
  id: number;
  title: string;
  description: string;
};

export default function APIproduct() {
  const { id } = useParams();
  const [product, setProduct] = useState<ProductDetails | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    let isMounted = true;
    setLoading(true);
    setError(null);

    fetch(`https://fakestoreapi.com/products/${id}`)
      .then(async (res) => {
        if (!res.ok) {
          throw new Error(`Request failed: ${res.status}`);
        }
        return (await res.json()) as ProductDetails;
      })
      .then((data) => {
        if (isMounted) setProduct(data);
      })
      .catch((e: unknown) => {
        if (isMounted) setError((e as Error).message);
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [id]);

  if (loading) {
    return <div style={{ padding: 16, color: "#fff" }}>Loading product…</div>;
  }

  if (error) {
    return (
      <div style={{ padding: 16, color: "#fff" }}>
        Failed to load product: {error}
      </div>
    );
  }

  if (!product) {
    return <div style={{ padding: 16, color: "#fff" }}>No product found.</div>;
  }

  return (
    <div style={{ padding: 16, color: "#fff" }}>
      <h2 style={{ margin: 0 }}>{product.title}</h2>
      <p style={{ marginTop: 8 }}>{product.description}</p>
    </div>
  );
}


