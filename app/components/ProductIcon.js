const PRODUCT_IMAGES = {
  lamp: {
    src: "/images/products/lamp.jpg",
    alt: "โคมไฟตั้งโต๊ะมินิมอล Lumina",
  },
  keyboard: {
    src: "/images/products/keyboard.jpg",
    alt: "คีย์บอร์ดไร้สาย Tactile Pro 75%",
  },
  mug: {
    src: "/images/products/mug.jpg",
    alt: "แก้วเซรามิกเก็บอุณหภูมิ Kyoto",
  },
  mat: {
    src: "/images/products/mat.jpg",
    alt: "แผ่นรองโต๊ะหนังสังเคราะห์พรีเมียม",
  },
  stand: {
    src: "/images/products/stand.jpg",
    alt: "แท่นวางโน้ตบุ๊กอลูมิเนียมพับได้",
  },
  speaker: {
    src: "/images/products/speaker.jpg",
    alt: "ลำโพงบลูทูธพกพา Acoustic Mini",
  },
  bottle: {
    src: "/images/products/bottle.jpg",
    alt: "กระบอกน้ำสแตนเลส Minimal 500ml",
  },
  hub: {
    src: "/images/products/hub.jpg",
    alt: "USB-C Multiport Hub 7-in-1",
  },
};

/**
 * Renders the AI-generated studio product photo for the given product type.
 */
export default function ProductIcon({ type }) {
  const image = PRODUCT_IMAGES[type] || PRODUCT_IMAGES.hub;

  return <img src={image.src} alt={image.alt} className="product-ai-img" />;
}
