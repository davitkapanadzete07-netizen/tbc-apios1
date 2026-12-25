import React, { useState, useEffect } from "react";

const PRODUCTS = [
  {
    id: 1,
    brand: "Jean Paul Gaultier",
    name: "LE MALE ELIXIR",
    gender: "men",
    genderLabel: "კაცი",
    desc: "თაფლის, თამბაქოსა და ვანილის მდიდრული კომპოზიცია.",
    price: 145.0,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlsAfNDyAjEcU6ZGfvHA5ydNtVd7JUBdI_lNytceOPtw&s=10",
  },
  {
    id: 2,
    brand: "Emporio Armani",
    name: "STRONGER WITH YOU INTENSELY",
    gender: "men",
    genderLabel: "კაცი",
    desc: "ვარდისფერი წიწაკის, ტოფისა და ვანილის თბილი, ინტენსიური სურნელი.",
    price: 135.0,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGGmSslsLVyRXhH8F7yc5Q3drjLVA_3oz0XrcEteaxHA&s=10",
  },
  {
    id: 3,
    brand: "Yves Saint Laurent",
    name: "LIBRE EDP",
    gender: "women",
    genderLabel: "ქალი",
    desc: "ფრანგული ლავანდის, ფორთოხლის ყვავილისა და ვანილის ჰარმონია.",
    price: 140.0,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRistEsmaqTJRjB4j0catFhvD9yt4KmtR_k-pKQ35E6-A&s=10",
  },
  {
    id: 4,
    brand: "Lancôme",
    name: "LA VIE EST BELLE",
    gender: "women",
    genderLabel: "ქალი",
    desc: "ირისის, ჟასმინისა და ტკბილი პრალინეს დახვეწილი, ქალური შლეიფი.",
    price: 135.0,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQE0f7MYwqBpevBJE-PqCF4QAns8uuQH5qsnBFbIyeepQ&s=10",
  },
];

export default function App() {
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("apios_cart")) || [];
    } catch {
      return [];
    }
  });
  const [toast, setToast] = useState(null);

  useEffect(() => {
    localStorage.setItem("apios_cart", JSON.stringify(cart));
  }, [cart]);

  const showToast = (message, isWarning = false) => {
    setToast({ message, isWarning });
    setTimeout(() => setToast(null), 2400);
  };

  const addToCart = (product) => {
    const user = JSON.parse(localStorage.getItem("apios_user"));
    if (!user) {
      showToast("ყიდვისთვის ჯერ გაიარეთ ავტორიზაცია!", true);
      setTimeout(() => {
        window.location.href = "auth.html";
      }, 1500);
      return;
    }
    setCart((prev) => [...prev, product]);
    showToast(`${product.name} დაემატა კალათაში`);
  };

  return (
    <div style={styles.body}>
      {/* Navbar */}
      <nav style={styles.navbar}>
        <div style={styles.navContainer}>
          <a href="index.html" style={styles.logoText}>
            APIOS
          </a>
          <ul style={styles.navLinks}>
            <li><a href="index.html" style={styles.navLinkActive}>მთავარი</a></li>
            <li><a href="Shop.html" style={styles.navLink}>მაღაზია</a></li>
            <li><a href="auth.html" style={styles.navLink}>ავტორიზაცია</a></li>
            <li><a href="ai.html" style={styles.navLink}>არჩევა</a></li>
            <li>
              <a href="cart.html" style={styles.navLink}>
                კალათა ({cart.length})
              </a>
            </li>
            <li><a href="profail.html" style={styles.navLink}>პროფილი</a></li>
          </ul>
        </div>
      </nav>

      {/* Hero */}
      <header style={styles.hero}>
        <span style={styles.heroTag}>Luxury Fragrance Boutique</span>
        <h1 style={styles.heroTitle}>
          აღმოაჩინე შენი <span style={styles.goldText}>უნიკალური</span> სურნელი
        </h1>
        <p style={styles.heroDesc}>
          APIOS — პარფიუმერიის პრემიუმ სივრცე, სადაც მსოფლიოს წამყვანი ბრენდების
          ორიგინალი სუნამოები ერთ სივრცეშია თავმოყრილი.
        </p>
        <div style={styles.heroActions}>
          <a href="Shop.html" style={styles.btnPrimary}>
            ყველა სუნამო
          </a>
        </div>
      </header>

      {/* Products */}
      <main style={styles.productsSection}>
        <h2 style={styles.sectionTitle}>ჩვენი რჩეულები</h2>
        <div style={styles.grid}>
          {PRODUCTS.map((p) => (
            <div key={p.id} style={styles.card}>
              <div style={styles.imgWrapper}>
                <img src={p.image} alt={p.name} style={styles.img} />
              </div>
              <div style={styles.cardInfo}>
                <div style={styles.cardTop}>
                  <span style={styles.brand}>{p.brand}</span>
                  <span
                    style={{
                      ...styles.badge,
                      ...(p.gender === "women" ? styles.badgeWomen : {}),
                    }}
                  >
                    {p.genderLabel}
                  </span>
                </div>
                <h3 style={styles.productName}>{p.name}</h3>
                <p style={styles.desc}>{p.desc}</p>
                <div style={styles.cardBottom}>
                  <span style={styles.price}>${p.price.toFixed(2)}</span>
                  <button
                    onClick={() => addToCart(p)}
                    style={styles.buyBtn}
                  >
                    ყიდვა
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Toast */}
      {toast && (
        <div
          style={{
            ...styles.toast,
            ...(toast.isWarning ? styles.toastWarning : {}),
          }}
        >
          {toast.message}
        </div>
      )}

      {/* Footer */}
      <footer style={styles.footer}>
        <div style={styles.footerLine} />
        <p style={styles.footerText}>
          თბილისი, ტექნოპარკის ინოვაციების ცენტრი · დავით კაპანაძე და TBC ტექ სკოლა
        </p>
      </footer>
    </div>
  );
}

const styles = {
  body: {
    background: "radial-gradient(circle at 80% 10%, #241d31 0%, #0a0a0f 55%)",
    backgroundColor: "#0a0a0f",
    color: "#f4efe6",
    minHeight: "100vh",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  navbar: {
    background: "rgba(12, 11, 18, 0.85)",
    backdropFilter: "blur(16px)",
    borderBottom: "1px solid rgba(226, 194, 144, 0.16)",
    padding: "16px 40px",
    position: "sticky",
    top: 0,
    zIndex: 100,
  },
  navContainer: {
    maxWidth: "1280px",
    margin: "0 auto",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "16px",
  },
  logoText: {
    textDecoration: "none",
    fontSize: "22px",
    fontWeight: 700,
    letterSpacing: "5px",
    color: "#e8cfa4",
  },
  navLinks: {
    listStyle: "none",
    display: "flex",
    gap: "24px",
    margin: 0,
    padding: 0,
    flexWrap: "wrap",
  },
  navLink: {
    textDecoration: "none",
    color: "#9c9aa6",
    fontSize: "14px",
    fontWeight: 500,
  },
  navLinkActive: {
    textDecoration: "none",
    color: "#e8cfa4",
    fontSize: "14px",
    fontWeight: 600,
  },
  hero: {
    maxWidth: "900px",
    margin: "0 auto",
    padding: "70px 24px 40px",
    textAlign: "center",
  },
  heroTag: {
    display: "inline-block",
    color: "#e8cfa4",
    fontSize: "12px",
    letterSpacing: "2px",
    textTransform: "uppercase",
    border: "1px solid rgba(226, 194, 144, 0.25)",
    background: "rgba(201, 160, 99, 0.08)",
    padding: "6px 14px",
    borderRadius: "30px",
    marginBottom: "20px",
  },
  heroTitle: {
    fontSize: "44px",
    lineHeight: 1.2,
    marginBottom: "18px",
  },
  goldText: {
    color: "#e8cfa4",
  },
  heroDesc: {
    color: "#9c9aa6",
    fontSize: "16px",
    lineHeight: 1.7,
    marginBottom: "28px",
  },
  heroActions: {
    display: "flex",
    justifyContent: "center",
    gap: "14px",
  },
  btnPrimary: {
    background: "linear-gradient(135deg, #e8cfa4 0%, #c9a063 100%)",
    color: "#141219",
    textDecoration: "none",
    padding: "13px 28px",
    borderRadius: "10px",
    fontSize: "14px",
    fontWeight: 700,
  },
  productsSection: {
    maxWidth: "1280px",
    margin: "0 auto",
    padding: "30px 40px 70px",
  },
  sectionTitle: {
    fontSize: "26px",
    marginBottom: "24px",
    borderBottom: "1px solid rgba(255,255,255,0.08)",
    paddingBottom: "12px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(360px, 1fr))",
    gap: "24px",
  },
  card: {
    background: "rgba(255, 255, 255, 0.04)",
    border: "1px solid rgba(226, 194, 144, 0.16)",
    borderRadius: "18px",
    padding: "20px",
    display: "flex",
    gap: "20px",
    alignItems: "center",
  },
  imgWrapper: {
    width: "130px",
    height: "150px",
    background: "rgba(0,0,0,0.28)",
    borderRadius: "12px",
    padding: "10px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  img: {
    maxWidth: "100%",
    maxHeight: "100%",
    objectFit: "contain",
  },
  cardInfo: {
    flex: 1,
  },
  cardTop: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "6px",
  },
  brand: {
    fontSize: "11px",
    color: "#9c9aa6",
    textTransform: "uppercase",
    letterSpacing: "1px",
  },
  badge: {
    fontSize: "11px",
    padding: "2px 9px",
    borderRadius: "20px",
    color: "#e8cfa4",
    border: "1px solid rgba(226, 194, 144, 0.3)",
    background: "rgba(201, 160, 99, 0.12)",
  },
  badgeWomen: {
    color: "#f4c2d1",
    borderColor: "rgba(235, 168, 190, 0.4)",
    background: "rgba(235, 168, 190, 0.12)",
  },
  productName: {
    color: "#e8cfa4",
    fontSize: "18px",
    margin: "0 0 6px",
  },
  desc: {
    color: "#9c9aa6",
    fontSize: "13px",
    lineHeight: 1.5,
    margin: "0 0 14px",
  },
  cardBottom: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  price: {
    fontSize: "19px",
    fontWeight: 700,
  },
  buyBtn: {
    background: "linear-gradient(135deg, #e8cfa4 0%, #c9a063 100%)",
    color: "#141219",
    border: "none",
    padding: "9px 22px",
    borderRadius: "8px",
    fontWeight: 700,
    cursor: "pointer",
  },
  toast: {
    position: "fixed",
    bottom: "24px",
    right: "24px",
    background: "rgba(24, 22, 34, 0.96)",
    color: "#e8cfa4",
    border: "1px solid rgba(226, 194, 144, 0.55)",
    padding: "12px 22px",
    borderRadius: "10px",
    fontSize: "14px",
    zIndex: 1000,
  },
  toastWarning: {
    borderColor: "#f4a261",
    color: "#f4c095",
  },
  footer: {
    maxWidth: "1280px",
    margin: "0 auto",
    padding: "0 40px 40px",
    textAlign: "center",
  },
  footerLine: {
    height: "1px",
    background:
      "linear-gradient(90deg, transparent, rgba(226, 194, 144, 0.28), transparent)",
    marginBottom: "24px",
  },
  footerText: {
    color: "#9c9aa6",
    fontSize: "13px",
  },
};