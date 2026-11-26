# 🥟 Fifteen Minutes, One Samosa
### Full-Stack Interactive Campus Canteen Ordering & Express Pickup System
**Course:** INT335 – Design Thinking  
**Project ID:** P20 | **Team:** Team 5  
**University:** Lovely Professional University (LPU)  
**Location:** Central Food Court (Express Counter 2)  
**GitHub Repository:** [https://github.com/aparshchaudhary/fifteen-minutes-one-samosa](https://github.com/aparshchaudhary/fifteen-minutes-one-samosa)

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/aparshchaudhary/fifteen-minutes-one-samosa)

---

## 🎯 Problem Statement & Design Thinking Goal
At **Lovely Professional University (LPU)**, students have brief 15-minute transition breaks between academic blocks. Over 400+ students rush into university canteens simultaneously, leading to:
- 12–18 minute queue waiting times
- Slow manual order punching and cash/card transaction bottlenecks
- Delayed food collection, causing students to either skip meals or arrive late to lectures.

**Project Objective:** Build a responsive, student-friendly, token-driven advance ordering and organized express pickup web application with real-time vendor order dispatch synchronization.

---

## 🏗️ Architecture & Modules Overview

### 1. Student Interface (Mobile-First Prototype)
- **Module 1: Home Page:** LPU Canteen branding (`P20 • Team 5`), greeting banner, quick access grid (Menu, My Orders, Track Order, Offers), live break rush status indicator (`Moderate ~10m wait`), and popular snacks showcase.
- **Module 2: Food Menu:** Categorized food menu (**Snacks**, **Meals**, **Beverages**), real-time search, category filter pills, stock availability indicators, and interactive `+` / `-` quantity controls for:
  - 🥟 **Samosa (2 pcs)** – ₹20
  - 🍔 **Veg Burger** – ₹50
  - 🌯 **Paneer Roll** – ₹60
  - 🍜 **Masala Maggi** – ₹40
  - ☕ **Cold Coffee** – ₹50
  - 🥪 **Veg Cheese Sandwich** – ₹40
  - *Plus Chole Bhature, Rajma Chawal, and Masala Chai*.
- **Module 3: Shopping Cart:** Selected items list, dynamic quantity adjustment, item removal with automatic subtotal and total calculations (Platform fee: **₹0 Free for LPU Students**).
- **Module 4: Checkout:** Student name & roll number fields, designated pickup location (**Counter 2 • Block 34**), simulated payment options (**UPI**, **Campus Wallet / LPU ID**, and **Cash at Counter**), and *"Place Order"* button.
- **Module 5: Token Generation:** Festive confetti animation, prominent unique token display (e.g., `#A128`, `#A130`), estimated preparation time (**~10–12 minutes**), and direct tracking links.
- **Module 6: Live Order Tracking:** 6-stage real-time progress timeline:
  1. 🟢 **Order Placed** (*9:41 AM*)
  2. 🔵 **Accepted** (*9:42 AM*)
  3. 🟣 **In Preparation** (*Cooking on grill & fryers*)
  4. 🟣 **Almost Ready** (*Packaging & token verification*)
  5. 🟢 **Ready for Pickup** (*Call student to Counter 2*)
  6. ⚪ **Completed** (*Picked up by student*)
- **Module 7: Order Ready Notification:** Cloche illustration with steam rays, prominent token number, explicit pickup counter number (**Counter 2**), digital barcode for scanner verification, and *"Mark as Picked Up"* action.
- **Module 8: Pickup Confirmation:** Green success badge, *"Time Saved: ~15–18 minutes"*, *"Order Again"* shortcut, and *"Give Feedback"* button.
- **Module 10: My Orders (History):** Full persistent history of active and completed orders with timestamps, totals, item breakdowns, and direct *"Track Live Progress"* buttons.
- **Module 11: Feedback System:** Star rating (1–5 stars), quick experience tags (*⚡ Fast Pickup*, *🔥 Hot & Fresh*, *👌 Friendly Staff*), written remarks, and persistent storage on the order record.

### 2. Module 9: Canteen Vendor Dashboard (Counter 2 Operator)
- Live order queue displaying all incoming student orders in real time.
- Metrics dashboard: **New Incoming**, **Cooking / In Prep**, **Ready at Counter**, **Completed Today**, and **Shift Revenue (₹)**.
- Filter tabs: **All Orders**, **New**, **In Prep**, **Ready**, and **Completed**.
- Order management actions:
  - **Accept Order** or **Reject Order** (with custom reason)
  - **Start Cooking / Preparation**
  - **Mark Almost Ready (Packing)**
  - **Notify Student: Ready for Pickup!** (immediately updates student screen)
  - **Confirm Handover & Pickup**
- Real-time synchronization: When the vendor changes status, student tracking updates immediately through reactive LocalStorage and custom event dispatching!

### 3. Presentation & Showcase Mode
- **8 Screens Showcase (Poster View):** Renders all 8 screens side-by-side with purple title pills matching the university design thinking slide.
- **Quick Jump Screen Navigator:** Click through screens 1 through 8 directly during professor presentations.
- **Design Thinking Modal:** Complete 5-stage framework documentation (*Empathize, Define, Ideate, Prototype, Test*).

---

## 💻 Tech Stack
- **Framework:** React 19 + TypeScript
- **Styling:** Tailwind CSS (Custom Purple & Lavender Theme `#6C2BD9`, `#7C3AED`)
- **Icons:** Lucide React
- **Animations & Effects:** Canvas Confetti & CSS keyframe glow pulses
- **Persistence:** LocalStorage with multi-tab storage event synchronization
- **Build Tool:** Vite 8.3.0

---

## 🚀 How to Run the Application Locally

### 1. Open Terminal and Navigate to the Directory
```powershell
cd C:\Users\hp\.gemini\antigravity\scratch\fifteen-minutes-one-samosa
```

### 2. Start the Development Server
```powershell
npm run dev
```

### 3. Open in Browser
Open your browser and navigate to:
```
http://localhost:5173
```

---

## 🧪 Testing the Complete End-to-End Workflow

1. **Student Places Order:**
   - On the Student App, click **"Order Now"** or go to **Menu**.
   - Add **Samosa (2 pcs)** and **Cold Coffee**.
   - Open Cart, review bill (Subtotal: ₹70, Total: ₹70), click **"Proceed to Order"**.
   - Verify Student Details (**Aarav Sharma**, Roll **12019483**), choose **UPI** or **Campus Wallet**, and click **"Place Order"**.
   - Receive unique Token (e.g. `#A130`).
2. **Vendor Manages Order:**
   - In the top header bar, click **"Vendor Dashboard"** (notice the yellow alert badge for new orders!).
   - Find Order `#A130` in the queue.
   - Click **"Accept Order"** → **"Start Cooking"** → **"Mark Almost Ready"** → **"Call Student: Ready for Pickup!"**.
3. **Student Collects & Reviews:**
   - Switch back to **"Student App"**.
   - The screen shows the glowing **"Your Order is Ready! ✅"** notification with Counter 2 instructions!
   - Click **"Mark as Picked Up"** → See Order Completed screen (**18 mins saved**).
   - Click **"Give Feedback"**, leave 5 stars and comments, and click **"Save Feedback"**.
   - Open **"My Orders"** from the bottom bar to review past orders and feedback anytime!
4. **Automated Test Suite:**
   Run the CLI test suite anytime:
   ```powershell
   node test-app.js
   ```
   *(All 29 tests pass with 0 failures).*
