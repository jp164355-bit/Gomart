import { useState, useEffect } from "react";
import "./App.css";

/* ================= PRODUCTS ================= */

const productsData = [
  { id: 1, name: "Rice 5kg", price: 350, icon: "🍚", cat: "Grocery" },
  { id: 2, name: "Milk 1L", price: 60, icon: "🥛", cat: "Dairy" },
  { id: 3, name: "Bread", price: 40, icon: "🍞", cat: "Bakery" },
  { id: 4, name: "Eggs", price: 90, icon: "🥚", cat: "Dairy" },
  { id: 5, name: "Oil 1L", price: 180, icon: "🛢️", cat: "Grocery" },
  { id: 6, name: "Shampoo", price: 220, icon: "🧴", cat: "Personal" },
  { id: 7, name: "Soap", price: 45, icon: "🧼", cat: "Personal" },
  { id: 8, name: "Tea Pack", price: 150, icon: "🍵", cat: "Grocery" },
  { id: 9, name: "Sugar 1kg", price: 55, icon: "🧂", cat: "Grocery" },
  { id: 10, name: "Salt 1kg", price: 25, icon: "🧂", cat: "Grocery" },

  { id: 11, name: "Coffee", price: 180, icon: "☕", cat: "Beverage" },
  { id: 12, name: "Biscuits", price: 30, icon: "🍪", cat: "Snacks" },
  { id: 13, name: "Chips", price: 50, icon: "🍟", cat: "Snacks" },
  { id: 14, name: "Butter", price: 90, icon: "🧈", cat: "Dairy" },
  { id: 15, name: "Cheese", price: 140, icon: "🧀", cat: "Dairy" },

  { id: 16, name: "Apple", price: 120, icon: "🍎", cat: "Fruits" },
  { id: 17, name: "Banana", price: 50, icon: "🍌", cat: "Fruits" },
  { id: 18, name: "Orange", price: 80, icon: "🍊", cat: "Fruits" },
  { id: 19, name: "Tomato", price: 40, icon: "🍅", cat: "Veg" },
  { id: 20, name: "Potato", price: 35, icon: "🥔", cat: "Veg" },
];

/* ================= APP ================= */

export default function App() {
  const [page, setPage] = useState("home");
  const [phone, setPhone] = useState("");
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);
  const [dark, setDark] = useState(false);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  /* Load */
  useEffect(() => {
    const c = JSON.parse(localStorage.getItem("cart"));
    const o = JSON.parse(localStorage.getItem("orders"));
    const d = JSON.parse(localStorage.getItem("dark"));

    if (c) setCart(c);
    if (o) setOrders(o);
    if (d) setDark(d);
  }, []);

  /* Save */
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
    localStorage.setItem("orders", JSON.stringify(orders));
    localStorage.setItem("dark", JSON.stringify(dark));
  }, [cart, orders, dark]);

  /* Add */
  const addToCart = (p) => {
    const found = cart.find((i) => i.id === p.id);

    if (found) {
      setCart(
        cart.map((i) =>
          i.id === p.id ? { ...i, qty: i.qty + 1 } : i
        )
      );
    } else {
      setCart([...cart, { ...p, qty: 1 }]);
    }
  };

  /* Qty */
  const changeQty = (id, t) => {
    setCart(
      cart
        .map((i) =>
          i.id === id
            ? { ...i, qty: t === "+" ? i.qty + 1 : i.qty - 1 }
            : i
        )
        .filter((i) => i.qty > 0)
    );
  };

  /* Total */
  const total = cart.reduce(
    (s, i) => s + i.price * i.qty,
    0
  );

  /* Login */
  const login = () => {
    if (phone.length !== 10) {
      alert("Enter valid number");
      return;
    }
    setPage("shop");
  };

  /* Order */
  const placeOrder = () => {
    const newOrder = {
      id: Date.now(),
      items: cart,
      total,
      date: new Date().toLocaleString(),
    };

    setOrders([...orders, newOrder]);
    setCart([]);
    setPage("orders");
  };

  /* ================= FILTER ================= */

  const filteredProducts = productsData.filter(
    (p) =>
      (category === "All" || p.cat === category) &&
      p.name.toLowerCase().includes(search.toLowerCase())
  );

  /* ================= HOME ================= */

  if (page === "home") {
    return (
      <div className="page-center">
        <div className="card-box">
          <h1>🛒 Smart Grocery</h1>
          <p>Fast • Fresh • Reliable</p>

          <button onClick={() => setPage("login")}>
            Get Started →
          </button>
        </div>
      </div>
    );
  }

  /* ================= LOGIN ================= */

  if (page === "login") {
    return (
      <div className="page-center">
        <div className="card-box">

          <h2>📱 Login</h2>

          <input
            type="number"
            placeholder="Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />

          <button onClick={login}>Continue</button>

        </div>
      </div>
    );
  }

  /* ================= SHOP ================= */

  if (page === "shop") {
    return (
      <div className={dark ? "app dark" : "app"}>
        <div className="container">

          {/* HEADER */}
          <header className="main-header">

            <h2>🛍 Smart Store</h2>

            <input
              className="search"
              placeholder="Search items..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <div>
              <button onClick={() => setDark(!dark)}>
                {dark ? "☀" : "🌙"}
              </button>

              <button onClick={() => setPage("cart")}>
                🛒 {cart.length}
              </button>

              <button onClick={() => setPage("orders")}>
                📦
              </button>
            </div>

          </header>

          {/* FILTER */}
          <div className="filter">

            {[
              "All",
              "Grocery",
              "Dairy",
              "Bakery",
              "Snacks",
              "Fruits",
              "Veg",
              "Beverage",
              "Personal",
            ].map((c) => (
              <button
                key={c}
                className={
                  category === c ? "filter-btn active" : "filter-btn"
                }
                onClick={() => setCategory(c)}
              >
                {c}
              </button>
            ))}

          </div>

          {/* PRODUCTS */}
          <div className="products">

            {filteredProducts.length === 0 && (
              <p>No Items Found</p>
            )}

            {filteredProducts.map((p) => (
              <div key={p.id} className="product-card">

                <h2>{p.icon}</h2>

                <h4>{p.name}</h4>

                <p className="cat">{p.cat}</p>

                <p className="price">₹{p.price}</p>

                <button onClick={() => addToCart(p)}>
                  Add
                </button>

              </div>
            ))}

          </div>

        </div>
      </div>
    );
  }

  /* ================= CART ================= */

  if (page === "cart") {
    return (
      <div className="container">

        <header>
          <h2>🛒 Cart</h2>

          <button onClick={() => setPage("shop")}>
            Back
          </button>
        </header>

        {cart.length === 0 && <p>Empty Cart</p>}

        {cart.map((i) => (
          <div key={i.id} className="cart-item">

            {i.icon} {i.name}

            <div>
              <button onClick={() => changeQty(i.id, "-")}>-</button>
              {i.qty}
              <button onClick={() => changeQty(i.id, "+")}>+</button>
            </div>

            ₹{i.price * i.qty}

          </div>
        ))}

        <h3>Total: ₹{total}</h3>

        {cart.length > 0 && (
          <button onClick={() => setPage("checkout")}>
            Checkout →
          </button>
        )}

      </div>
    );
  }

  /* ================= CHECKOUT ================= */

  if (page === "checkout") {
    return (
      <div className="page-center">
        <div className="card-box">

          <h2>🧾 Checkout</h2>

          <p>Total: ₹{total}</p>

          <button onClick={() => setPage("payment")}>
            Proceed to Pay
          </button>

          <button
            className="secondary"
            onClick={() => setPage("cart")}
          >
            Back
          </button>

        </div>
      </div>
    );
  }

  /* ================= PAYMENT ================= */

  if (page === "payment") {
    return (
      <div className="page-center">
        <div className="card-box">

          <h2>💳 Payment</h2>

          <p>Amount: ₹{total}</p>

          <button onClick={placeOrder}>
            Pay Now ✅
          </button>

        </div>
      </div>
    );
  }

  /* ================= ORDERS ================= */

  if (page === "orders") {
    return (
      <div className="container">

        <header>
          <h2>📦 Orders</h2>

          <button onClick={() => setPage("shop")}>
            Shop
          </button>
        </header>

        {orders.length === 0 && <p>No Orders</p>}

        {orders.map((o) => (
          <div key={o.id} className="order-card">

            <p>{o.date}</p>

            <p>₹{o.total}</p>

          </div>
        ))}

      </div>
    );
  }
}