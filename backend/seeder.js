// Run with `node seeder.js` after setting MONGO_URI in .env
// Seeds a realistic product catalog, an admin account, demo customers,
// and a spread of historical orders/payments so the storefront and the
// admin dashboard (stats, charts, deliveries, payments) aren't empty.
const dotenv = require("dotenv");
const path = require("path");
const connectDB = require("./config/db");
const Product = require("./models/Product");
const User = require("./models/User");
const Order = require("./models/Order");
const Payment = require("./models/Payment");
const Cart = require("./models/Cart");

dotenv.config({ path: path.join(__dirname, ".env") });
connectDB();


const products = [
  // ---- Smartphones ----
  {
    name: "NovaPhone X12",
    description:
      "Flagship smartphone with a 6.5\" AMOLED display, triple rear camera system, and all-day battery life. Built for speed, photography, and everything in between.",
    category: "Smartphones",
    brand: "Novatech",
    price: 799.0,
    discountPrice: 0,
    stock: 18,
    imageUrl: "https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=800&q=80",
    specifications: { Display: "6.5\" AMOLED 120Hz", Storage: "128GB", RAM: "8GB", Battery: "4500mAh", Camera: "50MP Triple", Chipset: "Octa-core 3.2GHz" },
    rating: 4.5,
    numReviews: 128,
    isFeatured: true,
  },
  {
    name: "Pulse Phone Z3 Pro",
    description:
      "A pro-grade smartphone with a periscope zoom lens and titanium frame. Limited stock — once it's gone, it's gone.",
    category: "Smartphones",
    brand: "Pulsar",
    price: 649.99,
    discountPrice: 579.99,
    stock: 4,
    imageUrl: "https://images.unsplash.com/photo-1567581935884-3349723552ca?w=800&q=80",
    specifications: { Display: "6.7\" OLED 144Hz", Storage: "256GB", RAM: "12GB", Battery: "5000mAh", Camera: "64MP Periscope", Chipset: "Octa-core 3.4GHz" },
    rating: 4.3,
    numReviews: 76,
    isFeatured: false,
  },

  // ---- Laptops ----
  {
    name: "UltraBook 14",
    description:
      "A 14-inch lightweight laptop built for productivity on the go. 16GB RAM and a 512GB NVMe SSD keep everything snappy.",
    category: "Laptops",
    brand: "Compu-Tech",
    price: 999.0,
    discountPrice: 0,
    stock: 22,
    imageUrl: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&q=80",
    specifications: { Display: "14\" FHD IPS", CPU: "Intel Core i5", RAM: "16GB", Storage: "512GB SSD", Battery: "Up to 12 hours", Weight: "1.3kg" },
    rating: 4.6,
    numReviews: 94,
    isFeatured: true,
  },
  {
    name: "Vector Pro 16 Gaming Laptop",
    description:
      "Dedicated RTX graphics, a 165Hz display, and a chassis built to stay cool under pressure. Built for gamers and creators.",
    category: "Laptops",
    brand: "Vector",
    price: 1499.99,
    discountPrice: 1349.99,
    stock: 9,
    imageUrl: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=800&q=80",
    specifications: { Display: "16\" QHD 165Hz", CPU: "Intel Core i7", RAM: "32GB", Storage: "1TB SSD", GPU: "RTX 4060 8GB", Weight: "2.3kg" },
    rating: 4.7,
    numReviews: 61,
    isFeatured: true,
  },

  // ---- Audio ----
  {
    name: "Pro Wireless Earbuds",
    description: "Active noise-cancelling wireless earbuds with a 30-hour total battery life and a wireless charging case.",
    category: "Audio",
    brand: "SoundWave",
    price: 89.99,
    discountPrice: 69.99,
    stock: 60,
    imageUrl: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=800&q=80",
    specifications: { Driver: "11mm Dynamic", ANC: "Yes, -32dB", Battery: "8h + 22h case", Connectivity: "Bluetooth 5.3", "Water Resistance": "IPX5" },
    rating: 4.4,
    numReviews: 203,
    isFeatured: true,
  },
  {
    name: "AeroSound Studio Headphones",
    description: "Over-ear studio headphones tuned for balanced sound, with plush memory-foam ear cushions for long sessions.",
    category: "Audio",
    brand: "SoundWave",
    price: 179.99,
    discountPrice: 0,
    stock: 30,
    imageUrl: "https://images.unsplash.com/photo-1599669454699-248893623440?w=800&q=80",
    specifications: { Driver: "40mm Dynamic", ANC: "Yes, -28dB", Battery: "40 hours", Connectivity: "Bluetooth 5.2 / Wired", Weight: "260g" },
    rating: 4.5,
    numReviews: 88,
    isFeatured: false,
  },

  // ---- Wearables ----
  {
    name: "SmartFit Watch Series 5",
    description: "Fitness-tracking smartwatch with continuous heart-rate monitoring, built-in GPS, and a week-long battery.",
    category: "Wearables",
    brand: "FitGear",
    price: 199.99,
    discountPrice: 159.99,
    stock: 40,
    imageUrl: "https://images.unsplash.com/photo-1461141346587-763ab02bced9?w=800&q=80",
    specifications: { Display: "1.4\" AMOLED", Battery: "7 days", GPS: "Built-in", "Water Resistance": "5ATM", Sensors: "HR, SpO2, Accelerometer" },
    rating: 4.3,
    numReviews: 154,
    isFeatured: true,
  },
  {
    name: "PulseBand Square Smartwatch",
    description: "A square-faced smartwatch with always-on display and 100+ sport modes. Only a handful left in stock.",
    category: "Wearables",
    brand: "FitGear",
    price: 149.99,
    discountPrice: 0,
    stock: 5,
    imageUrl: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=800&q=80",
    specifications: { Display: "1.9\" AMOLED Always-on", Battery: "10 days", GPS: "Connected", "Water Resistance": "5ATM", Sensors: "HR, SpO2" },
    rating: 4.1,
    numReviews: 47,
    isFeatured: false,
  },

  // ---- Accessories ----
  {
    name: "PowerCell 20000mAh Power Bank",
    description: "High-capacity power bank with 65W fast-charging output — enough to charge a laptop and a phone together.",
    category: "Accessories",
    brand: "VoltCharge",
    price: 39.99,
    discountPrice: 29.99,
    stock: 80,
    imageUrl: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=800&q=80",
    specifications: { Capacity: "20000mAh", Output: "65W PD", Ports: "2x USB-C, 1x USB-A", Weight: "390g" },
    rating: 4.2,
    numReviews: 167,
    isFeatured: false,
  },
  {
    name: "Braided USB-C Fast Cable (2m)",
    description: "Tangle-resistant braided cable rated for 100W charging and 480Mbps data transfer.",
    category: "Accessories",
    brand: "VoltCharge",
    price: 14.99,
    discountPrice: 0,
    stock: 120,
    imageUrl: "https://images.unsplash.com/photo-1619689734967-0ee169df3e4e?w=800&q=80",
    specifications: { Length: "2 meters", Output: "100W PD", Material: "Braided Nylon", Data: "USB 2.0, 480Mbps" },
    rating: 4.0,
    numReviews: 211,
    isFeatured: false,
  },

  // ---- Gaming ----
  {
    name: "ProGrip Wireless Controller",
    description: "Low-latency wireless controller with textured grips and remappable back paddles.",
    category: "Gaming",
    brand: "PlayCore",
    price: 59.99,
    discountPrice: 0,
    stock: 45,
    imageUrl: "https://images.unsplash.com/photo-1592840496694-26d035b52b48?w=800&q=80",
    specifications: { Connectivity: "2.4GHz Wireless / USB-C", Battery: "20 hours", Compatibility: "PC, Console", Weight: "230g" },
    rating: 4.4,
    numReviews: 132,
    isFeatured: false,
  },
  {
    name: "NomadPlay Handheld Console",
    description: "A pocket-sized handheld console with a vivid 6\" display, ready for your library of favorites on the go.",
    category: "Gaming",
    brand: "PlayCore",
    price: 249.99,
    discountPrice: 219.99,
    stock: 3,
    imageUrl: "https://images.unsplash.com/photo-1531525645387-7f14be1bdbbd?w=800&q=80",
    specifications: { Display: "6\" 1080p IPS", Storage: "128GB", Battery: "6 hours", Connectivity: "Wi-Fi 6, Bluetooth 5.2" },
    rating: 4.6,
    numReviews: 39,
    isFeatured: true,
  },

  // ---- Smart Home ----
  {
    name: "EchoSphere Smart Speaker",
    description: "Voice-controlled smart speaker with rich 360° sound and a built-in smart-home hub.",
    category: "Smart Home",
    brand: "HomeHub",
    price: 99.99,
    discountPrice: 0,
    stock: 25,
    imageUrl: "https://images.unsplash.com/photo-1558089687-f282ffcbc126?w=800&q=80",
    specifications: { Sound: "360° Omnidirectional", Hub: "Zigbee + Wi-Fi", "Voice Assistant": "Built-in", Power: "AC Adapter" },
    rating: 4.3,
    numReviews: 71,
    isFeatured: false,
  },
  {
    name: "SnapPlug Smart Outlet (2-Pack)",
    description: "Wi-Fi smart plugs with energy monitoring, schedules, and voice-assistant compatibility.",
    category: "Smart Home",
    brand: "HomeHub",
    price: 24.99,
    discountPrice: 0,
    stock: 70,
    imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    specifications: { Connectivity: "Wi-Fi 2.4GHz", "Max Load": "13A / 1500W", App: "iOS & Android", Voice: "Works with major assistants" },
    rating: 4.1,
    numReviews: 98,
    isFeatured: false,
  },

  // ---- Cameras ----
  {
    name: "LumaShot DSLR Pro",
    description: "A 24MP DSLR with weather-sealed body and interchangeable lens mount — built for serious photography.",
    category: "Cameras",
    brand: "LumaOptics",
    price: 1299.0,
    discountPrice: 1149.0,
    stock: 6,
    imageUrl: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&q=80",
    specifications: { Sensor: "24MP APS-C", ISO: "100-25600", Video: "4K 30fps", Mount: "Interchangeable", Body: "Weather-sealed" },
    rating: 4.7,
    numReviews: 52,
    isFeatured: true,
  },
  {
    name: "TrailCam Action Camera 4K",
    description: "Rugged, waterproof action camera that shoots 4K60 footage with built-in stabilization.",
    category: "Cameras",
    brand: "LumaOptics",
    price: 179.99,
    discountPrice: 0,
    stock: 4,
    imageUrl: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800&q=80",
    specifications: { Video: "4K 60fps", Stabilization: "Electronic", Waterproof: "10m without case", Battery: "Up to 2 hours" },
    rating: 4.2,
    numReviews: 64,
    isFeatured: false,
  },
];

const customers = [
  { name: "Aisha Perera", email: "aisha@example.com", password: "customer123", phone: "+94 71 234 5678", address: { street: "12 Lake Road", city: "Negombo", postalCode: "11500", country: "Sri Lanka" } },
  { name: "Daniel Fernando", email: "daniel@example.com", password: "customer123", phone: "+94 77 345 6789", address: { street: "45 Galle Road", city: "Colombo", postalCode: "00300", country: "Sri Lanka" } },
  { name: "Maria Silva", email: "maria@example.com", password: "customer123", phone: "+94 76 456 7890", address: { street: "8 Hill Street", city: "Kandy", postalCode: "20000", country: "Sri Lanka" } },
  { name: "Kasun Jayasuriya", email: "kasun@example.com", password: "customer123", phone: "+94 70 567 8901", address: { street: "23 Marine Drive", city: "Galle", postalCode: "80000", country: "Sri Lanka" } },
  { name: "Nimal Rathnayake", email: "nimal@example.com", password: "customer123", phone: "+94 75 678 9012", address: { street: "5 Station Road", city: "Jaffna", postalCode: "40000", country: "Sri Lanka" } },
];

const daysAgo = (n) => new Date(Date.now() - n * 24 * 60 * 60 * 1000);

const importData = async () => {
  try {
    await Promise.all([
      Product.deleteMany(),
      User.deleteMany(),
      Order.deleteMany(),
      Payment.deleteMany(),
      Cart.deleteMany(),
    ]);

    const createdProducts = await Product.insertMany(products);
    const byName = Object.fromEntries(createdProducts.map((p) => [p.name, p]));

    await User.create({
      name: "Admin User",
      email: "admin@example.com",
      password: "admin123",
      role: "admin",
      phone: "+94 11 222 3333",
    });

    const createdCustomers = [];
    for (const c of customers) {
      const user = await User.create({ ...c, role: "customer" });
      createdCustomers.push(user);
    }

    const lineItem = (productName, quantity) => {
      const p = byName[productName];
      const price = p.discountPrice > 0 ? p.discountPrice : p.price;
      return { product: p._id, name: p.name, imageUrl: p.imageUrl, price, quantity };
    };

    const buildOrderTotals = (items) => {
      const itemsPrice = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
      const shippingPrice = itemsPrice > 100 ? 0 : 9.99;
      return { itemsPrice, shippingPrice, totalPrice: itemsPrice + shippingPrice };
    };

    const orderDefs = [
      { customer: 0, items: [lineItem("NovaPhone X12", 1)], status: "Delivered", payMethod: "Card", daysBack: 142, courier: "SwiftPost", tracking: "SW1042938" },
      { customer: 1, items: [lineItem("Pro Wireless Earbuds", 1), lineItem("Braided USB-C Fast Cable (2m)", 2)], status: "Delivered", payMethod: "Card", daysBack: 128, courier: "ExpressLine", tracking: "EL2293841" },
      { customer: 2, items: [lineItem("UltraBook 14", 1)], status: "Delivered", payMethod: "Bank Transfer", daysBack: 110, courier: "SwiftPost", tracking: "SW1042991" },
      { customer: 3, items: [lineItem("SmartFit Watch Series 5", 1)], status: "Cancelled", payMethod: "Cash on Delivery", daysBack: 96 },
      { customer: 4, items: [lineItem("EchoSphere Smart Speaker", 1), lineItem("SnapPlug Smart Outlet (2-Pack)", 1)], status: "Delivered", payMethod: "Card", daysBack: 84, courier: "ExpressLine", tracking: "EL2294120" },
      { customer: 0, items: [lineItem("ProGrip Wireless Controller", 1)], status: "Delivered", payMethod: "Card", daysBack: 70, courier: "SwiftPost", tracking: "SW1043310" },
      { customer: 1, items: [lineItem("Vector Pro 16 Gaming Laptop", 1)], status: "Delivered", payMethod: "Bank Transfer", daysBack: 58, courier: "SwiftPost", tracking: "SW1043402" },
      { customer: 2, items: [lineItem("AeroSound Studio Headphones", 1)], status: "Delivered", payMethod: "Card", daysBack: 45, courier: "ExpressLine", tracking: "EL2294560" },
      { customer: 3, items: [lineItem("PowerCell 20000mAh Power Bank", 2)], status: "Out for Delivery", payMethod: "Cash on Delivery", daysBack: 6, courier: "ExpressLine", tracking: "EL2295871", eta: 1 },
      { customer: 4, items: [lineItem("LumaShot DSLR Pro", 1)], status: "Shipped", payMethod: "Card", daysBack: 4, courier: "SwiftPost", tracking: "SW1043988", eta: 3 },
      { customer: 0, items: [lineItem("Pulse Phone Z3 Pro", 1), lineItem("Braided USB-C Fast Cable (2m)", 1)], status: "Confirmed", payMethod: "Card", daysBack: 2 },
      { customer: 1, items: [lineItem("NomadPlay Handheld Console", 1)], status: "Processing", payMethod: "Cash on Delivery", daysBack: 1 },
      { customer: 2, items: [lineItem("TrailCam Action Camera 4K", 1), lineItem("PulseBand Square Smartwatch", 1)], status: "Processing", payMethod: "Card", daysBack: 0 },
    ];

    for (const def of orderDefs) {
      const totals = buildOrderTotals(def.items);
      const createdAt = daysAgo(def.daysBack);
      const isDelivered = def.status === "Delivered";
      const isCancelled = def.status === "Cancelled";

      const order = await Order.create({
        user: createdCustomers[def.customer]._id,
        items: def.items,
        shippingAddress: {
          street: createdCustomers[def.customer].address.street,
          city: createdCustomers[def.customer].address.city,
          postalCode: createdCustomers[def.customer].address.postalCode,
          country: createdCustomers[def.customer].address.country,
        },
        paymentMethod: def.payMethod,
        paymentStatus: isDelivered ? "Paid" : isCancelled ? "Failed" : def.payMethod === "Cash on Delivery" ? "Pending" : "Paid",
        itemsPrice: totals.itemsPrice,
        shippingPrice: totals.shippingPrice,
        totalPrice: totals.totalPrice,
        orderStatus: def.status,
        deliveredAt: isDelivered ? daysAgo(def.daysBack - 4 > 0 ? def.daysBack - 4 : 0) : undefined,
        trackingNumber: def.tracking || "",
        courier: def.courier || "",
        estimatedDelivery: def.eta !== undefined ? daysAgo(-def.eta) : undefined,
        createdAt,
        updatedAt: createdAt,
      });

      await Payment.create({
        order: order._id,
        user: createdCustomers[def.customer]._id,
        amount: totals.totalPrice,
        method: def.payMethod,
        status: isCancelled ? "Failed" : isDelivered ? "Completed" : def.payMethod === "Cash on Delivery" ? "Pending" : "Completed",
        transactionId: isCancelled ? "" : `TXN-${order._id.toString().slice(-8).toUpperCase()}`,
        createdAt,
        updatedAt: createdAt,
      });
    }

    console.log("\nData imported successfully!\n");
    console.log("----------------------------------------------------");
    console.log(" Admin login    -> admin@example.com / admin123");
    console.log(" Customer login -> aisha@example.com / customer123");
    console.log("                   (daniel / maria / kasun / nimal @example.com, same password)");
    console.log("----------------------------------------------------");
    console.log(` Seeded ${createdProducts.length} products, ${createdCustomers.length} customers, ${orderDefs.length} orders.\n`);
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await Promise.all([
      Product.deleteMany(),
      User.deleteMany(),
      Order.deleteMany(),
      Payment.deleteMany(),
      Cart.deleteMany(),
    ]);
    console.log("Data destroyed!");
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

if (process.argv[2] === "-d") {
  destroyData();
} else {
  importData();
}
