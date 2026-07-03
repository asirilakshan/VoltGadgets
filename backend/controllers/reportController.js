const Order = require("../models/Order");
const Product = require("../models/Product");
const User = require("../models/User");
const Payment = require("../models/Payment");

// @desc Get summarized analytics for the admin Reports page
// @route GET /api/reports/summary
const getSummary = async (req, res) => {
  try {
    const [totalOrders, totalCustomers, totalProducts, deliveredOrders, allOrders] = await Promise.all([
      Order.countDocuments({}),
      User.countDocuments({ role: "customer" }),
      Product.countDocuments({}),
      Order.find({ orderStatus: { $ne: "Cancelled" } }),
      Order.find({}).sort({ createdAt: -1 }),
    ]);

    const totalRevenue = deliveredOrders.reduce((sum, o) => sum + o.totalPrice, 0);

    // revenue & order count grouped by month, last 6 months (oldest -> newest)
    const now = new Date();
    const months = [];
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      months.push({ key: `${d.getFullYear()}-${d.getMonth()}`, label: d.toLocaleString("en-US", { month: "short" }), revenue: 0, orders: 0 });
    }
    const monthIndex = Object.fromEntries(months.map((m, idx) => [m.key, idx]));
    allOrders.forEach((o) => {
      if (o.orderStatus === "Cancelled") return;
      const d = new Date(o.createdAt);
      const key = `${d.getFullYear()}-${d.getMonth()}`;
      if (key in monthIndex) {
        months[monthIndex[key]].revenue += o.totalPrice;
        months[monthIndex[key]].orders += 1;
      }
    });

    // orders grouped by status
    const statusCounts = {};
    allOrders.forEach((o) => {
      statusCounts[o.orderStatus] = (statusCounts[o.orderStatus] || 0) + 1;
    });

    // top-selling products by quantity across all non-cancelled orders
    const productTally = {};
    allOrders.forEach((o) => {
      if (o.orderStatus === "Cancelled") return;
      o.items.forEach((item) => {
        const key = item.product ? item.product.toString() : item.name;
        if (!productTally[key]) {
          productTally[key] = { name: item.name, imageUrl: item.imageUrl, quantity: 0, revenue: 0 };
        }
        productTally[key].quantity += item.quantity;
        productTally[key].revenue += item.quantity * item.price;
      });
    });
    const topProducts = Object.values(productTally)
      .sort((a, b) => b.quantity - a.quantity)
      .slice(0, 5);

    // low stock products
    const lowStockProducts = await Product.find({ stock: { $lte: 5 } })
      .select("name stock imageUrl price")
      .sort({ stock: 1 })
      .limit(6);

    // payment method breakdown
    const payments = await Payment.find({});
    const paymentMethodCounts = {};
    payments.forEach((p) => {
      paymentMethodCounts[p.method] = (paymentMethodCounts[p.method] || 0) + 1;
    });

    const recentOrders = await Order.find({}).populate("user", "name email").sort({ createdAt: -1 }).limit(6);

    res.json({
      totals: {
        revenue: totalRevenue,
        orders: totalOrders,
        customers: totalCustomers,
        products: totalProducts,
        avgOrderValue: totalOrders ? totalRevenue / totalOrders : 0,
      },
      revenueByMonth: months,
      statusCounts,
      topProducts,
      lowStockProducts,
      paymentMethodCounts,
      recentOrders,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getSummary };
