"use client";

import { useEffect, useMemo, useState } from "react";
import { CATEGORIES, PRODUCTS, PROMO_CODES } from "./data/products";
import ProductIcon from "./components/ProductIcon";

function formatPrice(amount) {
  return `฿${Number(amount).toLocaleString("th-TH")}`;
}

export default function StorePage() {
  const [products, setProducts] = useState(PRODUCTS);
  const [selectedCategory, setSelectedCategory] = useState("ทั้งหมด");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("featured");

  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [toast, setToast] = useState("");

  const [promoInput, setPromoInput] = useState("");
  const [appliedPromo, setAppliedPromo] = useState("");
  const [customer, setCustomer] = useState({ name: "", phone: "", address: "" });
  const [submitting, setSubmitting] = useState(false);
  const [orderError, setOrderError] = useState("");
  const [orderReceipt, setOrderReceipt] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    async function loadProducts() {
      try {
        const params = new URLSearchParams();
        if (selectedCategory !== "ทั้งหมด") params.set("category", selectedCategory);
        if (searchQuery.trim()) params.set("q", searchQuery.trim());
        const res = await fetch(`/api/products?${params.toString()}`, {
          signal: controller.signal,
        });
        if (res.ok) {
          const data = await res.json();
          setProducts(data.products);
        }
      } catch (err) {
        if (err.name !== "AbortError") {
          setProducts(PRODUCTS);
        }
      }
    }
    loadProducts();
    return () => controller.abort();
  }, [selectedCategory, searchQuery]);

  const sortedProducts = useMemo(() => {
    const list = [...products];
    if (sortBy === "price-asc") list.sort((a, b) => a.price - b.price);
    else if (sortBy === "price-desc") list.sort((a, b) => b.price - a.price);
    else if (sortBy === "rating") list.sort((a, b) => b.rating - a.rating);
    return list;
  }, [products, sortBy]);

  const totalItems = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );

  const discount = useMemo(() => {
    const promo = PROMO_CODES[appliedPromo];
    if (!promo || subtotal === 0) return 0;
    if (promo.discountPercent) return Math.round((subtotal * promo.discountPercent) / 100);
    if (promo.discountFlat) return Math.min(subtotal, promo.discountFlat);
    return 0;
  }, [appliedPromo, subtotal]);

  const shippingFee = subtotal === 0 ? 0 : subtotal >= 1500 ? 0 : 50;
  const grandTotal = Math.max(0, subtotal - discount + shippingFee);

  function showToast(message) {
    setToast(message);
    setTimeout(() => {
      setToast((prev) => (prev === message ? "" : prev));
    }, 2200);
  }

  function addToCart(product) {
    setOrderReceipt(null);
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    showToast(`เพิ่ม "${product.name}" ลงตะกร้าแล้ว`);
  }

  function updateQuantity(id, delta) {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function removeFromCart(id) {
    setCart((prev) => prev.filter((item) => item.id !== id));
  }

  function handleApplyPromo() {
    const code = promoInput.trim().toUpperCase();
    if (!code) return;
    if (PROMO_CODES[code]) {
      setAppliedPromo(code);
      showToast(`ใช้โค้ด ${code} สำเร็จ`);
    } else {
      showToast("ไม่พบโค้ดส่วนลดนี้ (ลอง WELCOME10 หรือ SAVE100)");
    }
  }

  async function handleCheckout(e) {
    e.preventDefault();
    setOrderError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer,
          items: cart.map((item) => ({ id: item.id, quantity: item.quantity })),
          promoCode: appliedPromo,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setOrderError(data.error || "เกิดข้อผิดพลาดในการสั่งซื้อ");
        return;
      }
      setOrderReceipt(data.order);
      setCart([]);
      setAppliedPromo("");
      setPromoInput("");
      setCustomer({ name: "", phone: "", address: "" });
    } catch {
      setOrderError("ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์ได้");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <div className="promo-bar">
        ส่งฟรีเมื่อสั่งซื้อครบ ฿1,500 ขึ้นไป | ใช้โค้ด <strong>WELCOME10</strong> ลด 10% หรือ{" "}
        <strong>SAVE100</strong> ลดทันที ฿100
      </div>

      <header className="navbar">
        <div className="nav-inner">
          <a href="#top" className="brand">
            <div className="brand-logo">K</div>
            <div className="brand-text">
              <span className="brand-name">KOTO Studio</span>
              <span className="brand-sub">Desk Gear &amp; Minimal Living</span>
            </div>
          </a>

          <div className="search-wrap">
            <span className="search-icon">🔍</span>
            <input
              type="search"
              className="search-input"
              placeholder="ค้นหาสินค้า เช่น โคมไฟ คีย์บอร์ด แก้ว..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <button className="cart-btn" onClick={() => setIsCartOpen(true)}>
            <span>🛒 ตะกร้า</span>
            <span className="cart-badge">{totalItems}</span>
          </button>
        </div>
      </header>

      <main id="top" className="container">
        <section className="hero">
          <div className="hero-content">
            <span className="hero-tag">คอลเลกชันใหม่ 2026 • Node.js + Next.js Store</span>
            <h1>จัดโต๊ะทำงานในฝัน ให้ทุกวันทำงานลื่นไหลกว่าเดิม</h1>
            <p>
              คัดสรรอุปกรณ์จัดโต๊ะทำงาน คีย์บอร์ดไร้สาย โคมไฟถนอมสายตา และของใช้ไลฟ์สไตล์ดีไซน์มินิมอล
              พร้อมระบบสั่งซื้อผ่าน Next.js API
            </p>
            <div className="hero-actions">
              <a href="#catalog" className="btn btn-light">
                เลือกชมสินค้าทั้งหมด
              </a>
              <button
                className="btn btn-primary"
                onClick={() => {
                  setSelectedCategory("ทั้งหมด");
                  setSearchQuery("");
                }}
              >
                ดูสินค้าขายดี
              </button>
            </div>
          </div>

          <div className="hero-stats">
            <div className="stat-box">
              <div className="stat-value">{PRODUCTS.length} รายการ</div>
              <div className="stat-label">สินค้าพร้อมส่ง</div>
            </div>
            <div className="stat-box">
              <div className="stat-value">4.8 ★</div>
              <div className="stat-label">คะแนนรีวิวเฉลี่ย</div>
            </div>
            <div className="stat-box">
              <div className="stat-value">24 ชม.</div>
              <div className="stat-label">จัดส่งรวดเร็ว</div>
            </div>
            <div className="stat-box">
              <div className="stat-value">รับประกัน</div>
              <div className="stat-label">สินค้าทุกชิ้น 1 ปี</div>
            </div>
          </div>
        </section>

        <section id="catalog" className="toolbar">
          <div className="category-list">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                className={`cat-btn ${selectedCategory === category ? "active" : ""}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <select
            className="sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="เรียงลำดับสินค้า"
          >
            <option value="featured">เรียงตาม: แนะนำ</option>
            <option value="price-asc">ราคา: ต่ำไปสูง</option>
            <option value="price-desc">ราคา: สูงไปต่ำ</option>
            <option value="rating">คะแนนรีวิวสูงสุด</option>
          </select>
        </section>

        {sortedProducts.length === 0 ? (
          <div className="empty-state">
            <p>ไม่พบสินค้าที่ตรงกับคำค้นหา &ldquo;{searchQuery}&rdquo;</p>
            <button
              className="btn btn-outline"
              style={{ marginTop: "0.75rem" }}
              onClick={() => {
                setSelectedCategory("ทั้งหมด");
                setSearchQuery("");
              }}
            >
              ล้างตัวกรอง
            </button>
          </div>
        ) : (
          <section className="product-grid">
            {sortedProducts.map((product) => {
              const discountPct = Math.round(
                ((product.originalPrice - product.price) / product.originalPrice) * 100
              );
              return (
                <article key={product.id} className="product-card">
                  <div
                    className="product-visual"
                    style={{ background: product.bgAccent }}
                    onClick={() => setSelectedProduct(product)}
                  >
                    {product.badge && <span className="product-badge">{product.badge}</span>}
                    {discountPct > 0 && (
                      <span className="product-discount">-{discountPct}%</span>
                    )}
                    {product.image ? (
                      <img
                        src={product.image}
                        alt={product.name}
                        className="product-img"
                      />
                    ) : (
                      <ProductIcon type={product.icon} size={84} color={product.color} />
                    )}
                  </div>

                  <div className="product-body">
                    <span className="product-cat">{product.category}</span>
                    <h2
                      className="product-title"
                      onClick={() => setSelectedProduct(product)}
                    >
                      {product.name}
                    </h2>
                    <div className="product-rating">
                      <span>★ {product.rating}</span> ({product.reviews} รีวิว)
                    </div>

                    <div className="product-footer">
                      <div className="price-group">
                        <span className="price-now">{formatPrice(product.price)}</span>
                        <span className="price-old">
                          {formatPrice(product.originalPrice)}
                        </span>
                      </div>
                      <button
                        className="btn btn-primary"
                        onClick={() => addToCart(product)}
                      >
                        + ใส่ตะกร้า
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </section>
        )}
      </main>

      <footer className="footer">
        <p>© 2026 KOTO Studio — ร้านค้าตัวอย่างพัฒนาด้วย Node.js &amp; Next.js App Router</p>
      </footer>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <>
          <div className="backdrop" onClick={() => setSelectedProduct(null)} />
          <div className="modal" role="dialog" aria-modal="true">
            <div style={{ display: "flex", justifyContent: "flex-end" }}>
              <button
                className="icon-close"
                onClick={() => setSelectedProduct(null)}
                aria-label="ปิดหน้าต่าง"
              >
                ✕
              </button>
            </div>
            <div className="modal-grid">
              <div
                className="modal-visual"
                style={{ background: selectedProduct.bgAccent }}
              >
                {selectedProduct.image ? (
                  <img
                    src={selectedProduct.image}
                    alt={selectedProduct.name}
                    className="product-img"
                  />
                ) : (
                  <ProductIcon
                    type={selectedProduct.icon}
                    size={112}
                    color={selectedProduct.color}
                  />
                )}
              </div>
              <div>
                <span className="product-cat">{selectedProduct.category}</span>
                <h2 style={{ marginBottom: "0.4rem" }}>{selectedProduct.name}</h2>
                <div className="product-rating">
                  <span>★ {selectedProduct.rating}</span> ({selectedProduct.reviews} รีวิว) •
                  คงเหลือ {selectedProduct.stock} ชิ้น
                </div>
                <p style={{ fontSize: "0.92rem", color: "var(--text-muted)" }}>
                  {selectedProduct.description}
                </p>
                <ul className="spec-list">
                  {selectedProduct.specs.map((spec) => (
                    <li key={spec}>✓ {spec}</li>
                  ))}
                </ul>
                <div className="product-footer">
                  <div className="price-group">
                    <span className="price-now">{formatPrice(selectedProduct.price)}</span>
                    <span className="price-old">
                      {formatPrice(selectedProduct.originalPrice)}
                    </span>
                  </div>
                  <button
                    className="btn btn-primary"
                    onClick={() => {
                      addToCart(selectedProduct);
                      setSelectedProduct(null);
                    }}
                  >
                    + เพิ่มลงตะกร้า
                  </button>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Cart & Checkout Drawer */}
      {isCartOpen && (
        <>
          <div className="backdrop" onClick={() => setIsCartOpen(false)} />
          <aside className="drawer" aria-label="ตะกร้าสินค้า">
            <div className="drawer-header">
              <h2>ตะกร้าสินค้า ({totalItems})</h2>
              <button
                className="icon-close"
                onClick={() => setIsCartOpen(false)}
                aria-label="ปิดตะกร้า"
              >
                ✕
              </button>
            </div>

            <div className="drawer-body">
              {orderReceipt ? (
                <div className="success-box">
                  <h3>สั่งซื้อสำเร็จ! 🎉</h3>
                  <p style={{ fontSize: "0.9rem", marginBottom: "0.5rem" }}>
                    หมายเลขคำสั่งซื้อ: <strong>{orderReceipt.orderId}</strong>
                  </p>
                  <p style={{ fontSize: "0.85rem", color: "var(--text-muted)", marginBottom: "0.75rem" }}>
                    สถานะ: {orderReceipt.status}
                    <br />
                    ผู้รับ: {orderReceipt.customer.name} ({orderReceipt.customer.phone})
                    <br />
                    จัดส่งที่: {orderReceipt.customer.address}
                  </p>
                  <div className="summary-box">
                    {orderReceipt.items.map((item) => (
                      <div key={item.id} className="summary-row">
                        <span>
                          {item.name} x{item.quantity}
                        </span>
                        <span>{formatPrice(item.lineTotal)}</span>
                      </div>
                    ))}
                    <div className="summary-total">
                      <span>ยอดชำระสุทธิ</span>
                      <span>{formatPrice(orderReceipt.total)}</span>
                    </div>
                  </div>
                  <button
                    className="btn btn-primary"
                    style={{ width: "100%" }}
                    onClick={() => {
                      setOrderReceipt(null);
                      setIsCartOpen(false);
                    }}
                  >
                    เลือกซื้อสินค้าต่อ
                  </button>
                </div>
              ) : cart.length === 0 ? (
                <div className="empty-state">
                  <p>ยังไม่มีสินค้าในตะกร้า</p>
                  <button
                    className="btn btn-primary"
                    style={{ marginTop: "0.85rem" }}
                    onClick={() => setIsCartOpen(false)}
                  >
                    ไปเลือกสินค้า
                  </button>
                </div>
              ) : (
                <>
                  {cart.map((item) => (
                    <div key={item.id} className="cart-item">
                      <div
                        className="cart-thumb"
                        style={{ background: item.bgAccent }}
                      >
                        {item.image ? (
                          <img
                            src={item.image}
                            alt={item.name}
                            className="product-img"
                          />
                        ) : (
                          <ProductIcon type={item.icon} size={36} color={item.color} />
                        )}
                      </div>
                      <div className="cart-info">
                        <h4>{item.name}</h4>
                        <div className="cart-price">
                          {formatPrice(item.price * item.quantity)}
                        </div>
                        <div className="qty-controls">
                          <button
                            className="qty-btn"
                            onClick={() => updateQuantity(item.id, -1)}
                          >
                            -
                          </button>
                          <span>{item.quantity}</span>
                          <button
                            className="qty-btn"
                            onClick={() => updateQuantity(item.id, 1)}
                          >
                            +
                          </button>
                          <button
                            className="remove-btn"
                            onClick={() => removeFromCart(item.id)}
                          >
                            ลบออก
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}

                  <div className="promo-row">
                    <input
                      type="text"
                      className="input-field"
                      placeholder="โค้ดส่วนลด (WELCOME10 / SAVE100)"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                    />
                    <button
                      type="button"
                      className="btn btn-outline"
                      onClick={handleApplyPromo}
                    >
                      ใช้โค้ด
                    </button>
                  </div>

                  <div className="summary-box">
                    <div className="summary-row">
                      <span>ยอดรวมสินค้า</span>
                      <span>{formatPrice(subtotal)}</span>
                    </div>
                    {discount > 0 && (
                      <div className="summary-row" style={{ color: "var(--success)" }}>
                        <span>ส่วนลด ({appliedPromo})</span>
                        <span>-{formatPrice(discount)}</span>
                      </div>
                    )}
                    <div className="summary-row">
                      <span>ค่าจัดส่ง</span>
                      <span>{shippingFee === 0 ? "ฟรี" : formatPrice(shippingFee)}</span>
                    </div>
                    <div className="summary-total">
                      <span>ยอดสุทธิ</span>
                      <span>{formatPrice(grandTotal)}</span>
                    </div>
                  </div>

                  <form className="checkout-form" onSubmit={handleCheckout}>
                    <h3 style={{ fontSize: "0.98rem", marginBottom: "0.2rem" }}>
                      ข้อมูลสำหรับจัดส่ง
                    </h3>
                    <input
                      type="text"
                      className="input-field"
                      placeholder="ชื่อ-นามสกุลผู้รับ"
                      value={customer.name}
                      onChange={(e) =>
                        setCustomer((prev) => ({ ...prev, name: e.target.value }))
                      }
                      required
                    />
                    <input
                      type="tel"
                      className="input-field"
                      placeholder="เบอร์โทรศัพท์ติดต่อ"
                      value={customer.phone}
                      onChange={(e) =>
                        setCustomer((prev) => ({ ...prev, phone: e.target.value }))
                      }
                      required
                    />
                    <textarea
                      className="input-field"
                      rows={3}
                      placeholder="ที่อยู่สำหรับจัดส่งสินค้า"
                      value={customer.address}
                      onChange={(e) =>
                        setCustomer((prev) => ({ ...prev, address: e.target.value }))
                      }
                      required
                    />
                    {orderError && <div className="error-msg">{orderError}</div>}
                    <button
                      type="submit"
                      className="btn btn-primary"
                      disabled={submitting}
                    >
                      {submitting
                        ? "กำลังดำเนินการ..."
                        : `ยืนยันสั่งซื้อ (${formatPrice(grandTotal)})`}
                    </button>
                  </form>
                </>
              )}
            </div>
          </aside>
        </>
      )}

      {toast && <div className="toast">{toast}</div>}
    </>
  );
}
