// Mock data used across the app

export const PRODUCTS = [
  { id: "p1", name: "Wireless Mouse", price: 2075.0, stock: 40 },
  { id: "p2", name: "Mechanical Keyboard", price: 6225.0, stock: 15 },
  { id: "p3", name: "USB-C Hub", price: 2905.0, stock: 8 },
  { id: "p4", name: "Laptop Stand", price: 3735.0, stock: 22 },
  { id: "p5", name: "Webcam HD", price: 4980.0, stock: 5 },
  { id: "p6", name: "Noise Cancelling Headphones", price: 9960.0, stock: 12 },
];

// Discount codes - used for the Smart Discount Code Input (autocomplete)
export const COUPONS = [
  { code: "SAVE10", type: "percent", value: 10, description: "10% off entire cart" },
  { code: "SAVE20", type: "percent", value: 20, description: "20% off entire cart" },
  { code: "FLAT5", type: "flat", value: 415, description: "₹415 off entire cart" },
  { code: "FLAT15", type: "flat", value: 1245, description: "₹1245 off entire cart" },
  { code: "WELCOME25", type: "percent", value: 25, description: "25% off for new customers" },
  { code: "FREESHIP", type: "flat", value: 664, description: "₹664 off (shipping waiver)" },
  { code: "SUMMER30", type: "percent", value: 30, description: "30% off summer sale" },
  { code: "STUDENT10", type: "percent", value: 10, description: "10% student discount" },
];

// Loyalty Checker dataset - simulated fast lookup (hash map via object)
export const LOYALTY_MEMBERS = {
  CUST1001: { eligible: true, tier: "Gold", voucher: "GOLD-VOUCHER-15" },
  CUST1002: { eligible: true, tier: "Silver", voucher: "SILVER-VOUCHER-5" },
  CUST1003: { eligible: false, tier: "None", voucher: null },
  CUST1004: { eligible: true, tier: "Platinum", voucher: "PLAT-VOUCHER-25" },
  CUST1005: { eligible: false, tier: "None", voucher: null },
};

// Bundle Deal Center - automatic bundle rules
export const BUNDLES = [
  {
    id: "b1",
    name: "Desk Setup Combo",
    requiredItems: ["p1", "p2", "p4"],
    discountPercent: 15,
    description: "Mouse + Keyboard + Laptop Stand = 15% off these items",
  },
  {
    id: "b2",
    name: "Video Call Kit",
    requiredItems: ["p5", "p6"],
    discountPercent: 10,
    description: "Webcam + Headphones = 10% off these items",
  },
];
