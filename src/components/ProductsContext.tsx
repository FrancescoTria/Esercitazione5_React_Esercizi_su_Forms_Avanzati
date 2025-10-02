import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

export type Product = {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
};

type ProductsContextValue = {
  products: Product[];
  loading: boolean;
  error: string | null;
  refetch: () => void;
};

const ProductsContext = createContext<ProductsContextValue | null>(null);

export const ProductsProvider: React.FC<React.PropsWithChildren> = ({
  children,
}) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [version, setVersion] = useState(0);

  useEffect(() => {
    let isCancelled = false;
    const controller = new AbortController();
    async function load() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch("https://fakestoreapi.com/products", {
          signal: controller.signal,
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = (await res.json()) as Product[];
        if (!isCancelled) setProducts(data);
      } catch (e) {
        if (!isCancelled)
          setError(e instanceof Error ? e.message : "Unknown error");
      } finally {
        if (!isCancelled) setLoading(false);
      }
    }
    load();
    return () => {
      isCancelled = true;
      controller.abort();
    };
  }, [version]);

  const value = useMemo(
    () => ({
      products,
      loading,
      error,
      refetch: () => setVersion((v) => v + 1),
    }),
    [products, loading, error]
  );

  return (
    <ProductsContext.Provider value={value}>
      {children}
    </ProductsContext.Provider>
  );
};

export const useProducts = () => {
  const ctx = useContext(ProductsContext);
  if (!ctx)
    throw new Error("useProducts must be used inside <ProductsProvider>");
  return ctx;
};
