import "./App.css";
import Layout from "./layout/Layout";
import { CartProvider } from "./components/CartContext";
import { UserProvider } from "./components/UserContext";
import { ThemeProvider } from "./components/ThemeContext";
import { ProductsProvider } from "./components/ProductsContext";
import AppRouter from "./AppRouter";

function App() {
  return (
    <>
      <ThemeProvider>
        <CartProvider>
          <UserProvider>
            <ProductsProvider>
              <Layout />
              <AppRouter />
            </ProductsProvider>
          </UserProvider>
        </CartProvider>
      </ThemeProvider>
    </>
  );
}

export default App;
