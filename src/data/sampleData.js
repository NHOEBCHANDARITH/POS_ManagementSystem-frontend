export const products = [
  {
    id: 1, name: "AeroBook Pro 14", sku: "LAP-AP14-8-256-SV", category: "Laptops", price: 1249, stock: 12, taxable: true, image: "laptop",
    description: "A slim professional laptop built for demanding daily workflows, with a sharp display, all-day battery life, and a precision aluminum chassis.",
    specs: ["14-inch 2.8K IPS display", "12-core performance processor", "Up to 18 hours battery", "Wi-Fi 6E and Thunderbolt 4"],
    variations: {
      Color: [{ label: "Silver", value: "SV", color: "#d5d9dc", image: 0 }, { label: "Space Gray", value: "SG", color: "#73777a", image: 3 }, { label: "Black", value: "BK", color: "#111827", image: 2 }],
      RAM: [{ label: "8GB", value: "8", price: 0 }, { label: "16GB", value: "16", price: 180 }, { label: "32GB", value: "32", price: 420 }],
      Storage: [{ label: "256GB", value: "256", price: 0 }, { label: "512GB", value: "512", price: 180 }, { label: "1TB", value: "1T", price: 460 }],
    },
  },
  { id: 2, name: "VisionEdge 27” 4K", sku: "MON-VE27-4K", category: "Monitors", price: 429, stock: 18, taxable: true, image: "monitor", description: "A color-accurate 4K display with a slim bezel and flexible ergonomic stand.", specs: ["3840 × 2160 resolution", "98% DCI-P3 color", "USB-C 90W charging", "Height-adjustable stand"], variations: { Color: [{ label: "Black", value: "BK", color: "#111827" }] } },
  { id: 3, name: "SonicWave ANC 2", sku: "AUD-SW02-BK", category: "Headphones", price: 189, stock: 24, taxable: true, image: "headphones", description: "Immersive wireless headphones with adaptive noise cancellation and balanced studio sound.", specs: ["Adaptive ANC", "40-hour battery", "Bluetooth 5.3", "Memory foam cushions"], variations: { Color: [{ label: "Black", value: "BK", color: "#111827" }, { label: "Silver", value: "SV", color: "#cbd5e1" }] } },
  { id: 4, name: "Glide Pro Wireless", sku: "MSE-GP40-BK", category: "Mice", price: 69, stock: 31, taxable: true, image: "mouse", description: "A precise, quiet wireless mouse designed for comfortable all-day productivity.", specs: ["8,000 DPI sensor", "Silent magnetic clicks", "USB-C rechargeable", "Multi-device pairing"], variations: { Color: [{ label: "Black", value: "BK", color: "#111827" }, { label: "Graphite", value: "GR", color: "#475569" }] } },
  { id: 5, name: "CoreStation i7", sku: "DSK-CS7-1TB", category: "Desktops", price: 1499, stock: 7, taxable: true, image: "monitor", description: "A powerful desktop workstation for creative, technical, and business workloads.", specs: ["Intel Core i7 processor", "32GB DDR5 memory", "1TB NVMe SSD", "RTX graphics"], variations: { Storage: [{ label: "1TB", value: "1T", price: 0 }, { label: "2TB", value: "2T", price: 220 }] } },
  { id: 6, name: "TypeMaster TKL", sku: "KEY-TM87-RG", category: "Keyboards", price: 119, stock: 16, taxable: true, image: "laptop", description: "A compact mechanical keyboard with responsive switches and refined acoustics.", specs: ["Hot-swappable switches", "Per-key RGB", "Wireless and wired", "PBT keycaps"], variations: { Switch: [{ label: "Linear", value: "LN" }, { label: "Tactile", value: "TC" }] } },
  { id: 7, name: "PrintJet M240", sku: "PRN-PJ24-WH", category: "Printers", price: 249, stock: 9, taxable: true, image: "monitor", description: "A dependable wireless multifunction printer for home and small office use.", specs: ["Print, scan, copy", "Automatic duplex", "Wi-Fi printing", "35-page document feeder"], variations: { Color: [{ label: "White", value: "WH", color: "#f8fafc" }] } },
  { id: 8, name: "Vault SSD 2TB", sku: "STO-VL2T-NV", category: "Storage", price: 159, stock: 28, taxable: false, image: "mouse", description: "Fast, compact solid-state storage for backups, media, and large project files.", specs: ["2TB capacity", "Up to 2,000 MB/s", "USB-C 3.2", "Shock resistant"], variations: {} },
];

export const categories = [
  "All Products",
  "Laptops",
  "Desktops",
  "Monitors",
  "Keyboards",
  "Mice",
  "Headphones",
  "Printers",
  "Storage",
  "Accessories",
];

export const initialTransactions = [
  { id: "INV-2025-1048", date: "2025-06-18T10:42:00", customer: "Jordan Davis", cashier: "Alex Morgan", items: 3, payment: "Card", subtotal: 1691.5, discount: 84.58, tax: 128.55, total: 1735.47, status: "Completed", category: "Laptops", products: [{ name: "AeroBook Pro 14", qty: 1 }, { name: "SonicWave ANC 2", qty: 2 }] },
  { id: "INV-2025-1047", date: "2025-06-18T10:24:00", customer: "Maya Chen", cashier: "Alex Morgan", items: 2, payment: "KHQR", subtotal: 498, discount: 0, tax: 39.84, total: 537.84, status: "Completed", category: "Monitors", products: [{ name: "VisionEdge 27” 4K", qty: 1 }, { name: "Glide Pro Wireless", qty: 1 }] },
  { id: "INV-2025-1046", date: "2025-06-18T09:58:00", customer: "Walk-in Customer", cashier: "Sam Wilson", items: 1, payment: "Cash", subtotal: 119, discount: 0, tax: 9.52, total: 128.52, status: "Completed", category: "Keyboards", products: [{ name: "TypeMaster TKL", qty: 1 }] },
  { id: "INV-2025-1045", date: "2025-06-17T16:32:00", customer: "Jon Bell", cashier: "Sam Wilson", items: 3, payment: "E-wallet", subtotal: 617, discount: 30.85, tax: 46.89, total: 633.04, status: "Refunded", category: "Headphones", adjustment: -633.04, products: [{ name: "SonicWave ANC 2", qty: 2 }, { name: "PrintJet M240", qty: 1 }] },
  { id: "INV-2025-1044", date: "2025-06-17T14:15:00", customer: "Lena Ortiz", cashier: "Drew Cole", items: 2, payment: "Card", subtotal: 318, discount: 0, tax: 25.44, total: 343.44, status: "Completed", category: "Storage", products: [{ name: "Vault SSD 2TB", qty: 2 }] },
  { id: "INV-2025-1043", date: "2025-06-17T11:46:00", customer: "Chris Park", cashier: "Alex Morgan", items: 1, payment: "Card", subtotal: 1499, discount: 149.9, tax: 107.93, total: 1457.03, status: "Pending", category: "Desktops", products: [{ name: "CoreStation i7", qty: 1 }] },
];

export const revenueTrend = [
  { day: "Jun 12", revenue: 2890, orders: 21 },
  { day: "Jun 13", revenue: 3420, orders: 25 },
  { day: "Jun 14", revenue: 3180, orders: 23 },
  { day: "Jun 15", revenue: 4680, orders: 31 },
  { day: "Jun 16", revenue: 3920, orders: 28 },
  { day: "Jun 17", revenue: 5140, orders: 36 },
  { day: "Jun 18", revenue: 5450, orders: 39 },
];
