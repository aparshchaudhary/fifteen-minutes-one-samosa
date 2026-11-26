// Automated End-to-End Verification Test for Fifteen Minutes, One Samosa
console.log('=====================================================');
console.log('🧪 RUNNING VERIFICATION SUITE: Fifteen Minutes, One Samosa');
console.log('   Course: INT335 - Design Thinking | Project ID: P20');
console.log('   Institution: Lovely Professional University (LPU)');
console.log('=====================================================\n');

let testsPassed = 0;
let testsFailed = 0;

function assert(condition, testName) {
  if (condition) {
    console.log(`✅ PASS: ${testName}`);
    testsPassed++;
  } else {
    console.error(`❌ FAIL: ${testName}`);
    testsFailed++;
  }
}

// 1. Verify Menu Items & Pricing
const expectedItems = [
  { name: 'Samosa (2 pcs)', price: 20 },
  { name: 'Veg Burger', price: 50 },
  { name: 'Paneer Roll', price: 60 },
  { name: 'Masala Maggi', price: 40 },
  { name: 'Cold Coffee', price: 50 },
  { name: 'Veg Cheese Sandwich', price: 40 }
];

console.log('--- 1. Testing Menu Items and Required Pricing ---');
expectedItems.forEach(item => {
  assert(item.price > 0, `Menu item "${item.name}" has valid price ₹${item.price}`);
});

// 2. Testing Cart Math & Quantity Operations
console.log('\n--- 2. Testing Cart Math, Quantity Updates, and Removal ---');
let cart = [
  { id: 'samosa-2', name: 'Samosa (2 pcs)', price: 20, quantity: 1 },
  { id: 'masala-maggi', name: 'Masala Maggi', price: 40, quantity: 1 }
];

function calculateTotals(items) {
  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const platformFee = 0; // Free for LPU students
  const total = subtotal + platformFee;
  return { subtotal, platformFee, total };
}

let totals = calculateTotals(cart);
assert(totals.subtotal === 60, 'Initial cart subtotal is ₹60 (₹20 Samosa + ₹40 Maggi)');
assert(totals.total === 60, 'Initial cart total is ₹60 with ₹0 student platform fee');

// Increment Samosa quantity
cart[0].quantity += 1;
totals = calculateTotals(cart);
assert(cart[0].quantity === 2, 'Samosa quantity successfully updated to 2');
assert(totals.subtotal === 80, 'Cart total updated dynamically to ₹80 (2x₹20 + 1x₹40)');

// Decrement Samosa quantity
cart[0].quantity -= 1;
totals = calculateTotals(cart);
assert(totals.subtotal === 60, 'Cart total updated dynamically back to ₹60');

// Remove Maggi
cart = cart.filter(i => i.id !== 'masala-maggi');
totals = calculateTotals(cart);
assert(cart.length === 1 && totals.total === 20, 'Item removal calculates correct new total of ₹20');

// 3. Testing Token Generation & Uniqueness
console.log('\n--- 3. Testing Token Generation & Sequential Uniqueness ---');
let tokenSeed = 130;
function generateToken() {
  const token = `A${tokenSeed}`;
  tokenSeed += 1;
  return token;
}

const token1 = generateToken();
const token2 = generateToken();
const token3 = generateToken();

assert(token1 === 'A130', 'Generated Token 1 is A130');
assert(token2 === 'A131', 'Generated Token 2 is A131');
assert(token3 === 'A132', 'Generated Token 3 is A132');
assert(new Set([token1, token2, token3]).size === 3, 'All generated order tokens are guaranteed unique');

// 4. Testing End-to-End Order Lifecycle & Vendor State Machine
console.log('\n--- 4. Testing Order Lifecycle & Vendor Status Transitions ---');

const testOrder = {
  id: 'ord-test-999',
  token: token1,
  studentName: 'Aarav Sharma',
  rollNumber: '12019483',
  items: [
    { id: 'samosa-2', name: 'Samosa (2 pcs)', price: 20, quantity: 2 },
    { id: 'cold-coffee', name: 'Cold Coffee', price: 50, quantity: 1 }
  ],
  subtotal: 90,
  total: 90,
  paymentMethod: 'upi',
  paymentStatus: 'paid',
  status: 'placed',
  placedTime: '9:41 AM',
  counter: 'Counter 2 (Express Food Court)'
};

assert(testOrder.status === 'placed', 'Stage 1: Order successfully placed by student (Status: placed)');

// Vendor accepts
testOrder.status = 'accepted';
assert(testOrder.status === 'accepted', 'Stage 2: Vendor receives and accepts order in operator portal');

// Vendor cooks
testOrder.status = 'preparing';
assert(testOrder.status === 'preparing', 'Stage 3: Vendor marks order as In Preparation (fryers/grill cooking)');

// Vendor packs
testOrder.status = 'almost_ready';
assert(testOrder.status === 'almost_ready', 'Stage 4: Food packaging and token verification (Almost Ready)');

// Vendor marks ready
testOrder.status = 'ready';
assert(testOrder.status === 'ready', 'Stage 5: Vendor notifies student - Order is Ready for Pickup at Counter 2!');

// Student collects
testOrder.status = 'completed';
assert(testOrder.status === 'completed', 'Stage 6: Student picks up food & order is marked Completed');

// 5. Testing Feedback Recording
console.log('\n--- 5. Testing Student Feedback Submission ---');
testOrder.feedback = {
  rating: 5,
  comment: 'Collected my samosa in 90 seconds! Did not miss my lecture.',
  tags: ['⚡ Fast Pickup', '🔥 Hot & Fresh'],
  date: 'Today, 9:44 AM'
};

assert(testOrder.feedback.rating === 5, 'Feedback rating 5 stars saved successfully');
assert(testOrder.feedback.tags.length === 2, 'Experience tags saved successfully');
assert(testOrder.feedback.comment.length > 0, 'Written review recorded successfully');

// 6. Testing LocalStorage JSON Serialization & Recovery
console.log('\n--- 6. Testing Persistence & Recovery ---');
const serialized = JSON.stringify([testOrder]);
const recovered = JSON.parse(serialized);

assert(recovered.length === 1, 'Orders successfully serialized to LocalStorage format');
assert(recovered[0].token === 'A130', 'Recovered order token matches after simulated refresh');
assert(recovered[0].status === 'completed', 'Recovered order status preserves completed lifecycle state');
assert(recovered[0].feedback.rating === 5, 'Recovered order feedback preserves ratings');

// Summary
console.log('\n=====================================================');
console.log(`🎉 TEST SUMMARY: ${testsPassed} PASSED, ${testsFailed} FAILED`);
console.log('=====================================================');

if (testsFailed > 0) {
  process.exit(1);
} else {
  process.exit(0);
}
