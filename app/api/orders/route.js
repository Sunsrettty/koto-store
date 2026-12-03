import { NextResponse } from "next/server";
import { PRODUCTS, PROMO_CODES } from "../../data/products";

export async function POST(request) {
  try {
    const body = await request.json();
    const { customer, items, promoCode } = body || {};

    if (!customer?.name?.trim() || !customer?.phone?.trim() || !customer?.address?.trim()) {
      return NextResponse.json(
        { error: "กรุณากรอกชื่อ เบอร์โทรศัพท์ และที่อยู่จัดส่งให้ครบถ้วน" },
        { status: 400 }
      );
    }

    if (!Array.isArray(items) || items.length === 0) {
      return NextResponse.json(
        { error: "ไม่มีสินค้าในตะกร้า" },
        { status: 400 }
      );
    }

    // Recompute prices server-side from authoritative catalog
    let subtotal = 0;
    const verifiedItems = [];

    for (const item of items) {
      const product = PRODUCTS.find((p) => p.id === item.id);
      if (!product) {
        return NextResponse.json(
          { error: `ไม่พบสินค้า: ${item.id}` },
          { status: 400 }
        );
      }
      const quantity = Math.max(1, Math.min(99, Number(item.quantity) || 1));
      subtotal += product.price * quantity;
      verifiedItems.push({
        id: product.id,
        name: product.name,
        price: product.price,
        quantity,
        lineTotal: product.price * quantity,
      });
    }

    let discount = 0;
    const normalizedCode = (promoCode || "").trim().toUpperCase();
    const promo = PROMO_CODES[normalizedCode];
    if (promo) {
      if (promo.discountPercent) {
        discount = Math.round((subtotal * promo.discountPercent) / 100);
      } else if (promo.discountFlat) {
        discount = Math.min(subtotal, promo.discountFlat);
      }
    }

    const shippingFee = subtotal >= 1500 ? 0 : 50;
    const total = Math.max(0, subtotal - discount + shippingFee);
    const orderId = `ORD-${Date.now().toString().slice(-6)}`;

    return NextResponse.json({
      success: true,
      order: {
        orderId,
        createdAt: new Date().toLocaleString("th-TH"),
        customer: {
          name: customer.name.trim(),
          phone: customer.phone.trim(),
          address: customer.address.trim(),
        },
        items: verifiedItems,
        subtotal,
        discount,
        shippingFee,
        total,
        promoApplied: promo ? normalizedCode : null,
        status: "ยืนยันคำสั่งซื้อแล้ว (เตรียมจัดส่ง)",
      },
    });
  } catch {
    return NextResponse.json(
      { error: "ข้อมูลคำสั่งซื้อไม่ถูกต้อง" },
      { status: 400 }
    );
  }
}
