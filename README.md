# 🛍️ ShopEase – Modern E-Commerce Web Application

ShopEase is a modern, responsive e-commerce web application built with **Next.js, TypeScript, Tailwind CSS, and Supabase**. It provides a smooth online shopping experience with product discovery, shopping cart management, wishlist functionality, user authentication, and checkout.

🌐 **Live Demo:** [View ShopEase](https://ecommerce-app-silk-gamma.vercel.app/)

📂 **GitHub Repository:** [Ecommerce-app](https://github.com/Ruqsanakhanum/Ecommerce-app)

---

## ✨ Features

### 🏠 Homepage
- Modern and responsive homepage.
- Hero section with featured content.
- Product categories and featured products.
- Navigation and footer sections.

### 🛒 Product Management
- Browse available products.
- Search products by name.
- Filter products by category.
- Sort products by price.
- View individual product details.

### 🛍️ Shopping Cart
- Add products to cart.
- Increase or decrease product quantities.
- Remove individual products.
- Clear the entire cart.
- View order summary and total price.
- Persist cart data using Zustand.

### ❤️ Wishlist
- Add and remove products from wishlist.
- Dedicated wishlist page.
- Manage favourite products.

### 🔐 Authentication
- User registration and login.
- Supabase authentication.
- Protected account page.
- User profile management.
- Update profile information.
- Logout functionality.
- Forgot password and password recovery flow.

### 💳 Checkout
- Customer information form.
- Shipping information.
- Form validation using React Hook Form and Zod.
- Order summary.
- Demo order placement and confirmation.

> **Note:** Checkout currently demonstrates a frontend order flow. It does not process real payments or create orders in a production backend.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 16 | React framework and application routing |
| React | Component-based UI development |
| TypeScript | Type safety |
| Tailwind CSS | Styling and responsive design |
| Zustand | Global state management |
| Supabase | Authentication and user management |
| React Hook Form | Form handling |
| Zod | Form validation |
| Lucide React | Icons |
| Vercel | Deployment |
| Git & GitHub | Version control |

---

## 📁 Project Structure

```text
ecommerce-app/
│
├── public/
│   └── images/
│
├── src/
│   ├── app/
│   │   ├── account/
│   │   ├── cart/
│   │   ├── checkout/
│   │   ├── forgot-password/
│   │   ├── login/
│   │   ├── products/
│   │   ├── reset-password/
│   │   ├── signup/
│   │   ├── wishlist/
│   │   ├── globals.css
│   │   └── page.tsx
│   │
│   ├── components/
│   │   ├── home/
│   │   ├── layout/
│   │   ├── products/
│   │   ├── cart/
│   │   ├── wishlist/
│   │   └── checkout/
│   │
│   ├── data/
│   │
│   ├── store/
│   │
│   └── utils/
│       └── supabase/
│
├── .gitignore
├── package.json
├── README.md
└── tsconfig.json
```

---

## 🚀 Getting Started

Follow these steps to run ShopEase locally.

### 1. Clone the repository

```bash
git clone https://github.com/Ruqsanakhanum/Ecommerce-app.git
```

### 2. Navigate to the project directory

```bash
cd Ecommerce-app
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env.local` file in the project root.

Add your Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
```

Replace the placeholder values with your own Supabase project credentials.

**Important:** Never commit your `.env.local` file or expose private Supabase service-role keys.

### 5. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🔑 Supabase Configuration

ShopEase uses Supabase Authentication for user management.

To configure your own Supabase project:

1. Create a project in Supabase.
2. Copy your Project URL and Publishable Key.
3. Add them to `.env.local`.
4. Configure the authentication redirect URLs in Supabase.
5. Add your local and deployed application URLs to the allowed redirect URLs.

---

## 🧪 Testing

The application includes form validation and testing of key user interactions.

Features tested during development include:

- Signup form validation.
- Login form validation.
- Product search and filtering.
- Cart quantity updates and product removal.
- Checkout form validation.

---

## 🌐 Deployment

ShopEase is deployed using **Vercel**.

To deploy your own version:

1. Push the project to GitHub.
2. Import the repository into Vercel.
3. Configure the required environment variables.
4. Deploy the application.

---

## 💡 What I Learned

While developing ShopEase, I gained practical experience in:

- Building responsive applications using Next.js and React.
- Developing reusable components.
- Managing application state with Zustand.
- Integrating Supabase Authentication.
- Implementing protected routes.
- Handling forms and validation.
- Working with TypeScript.
- Managing code with Git and GitHub.
- Deploying applications using Vercel.

---

## 👩‍💻 Author

**Ruqsana Khanum**

Frontend Developer

- GitHub: [@Ruqsanakhanum](https://github.com/Ruqsanakhanum)

---

⭐ If you find this project useful, feel free to explore the repository!
## 📸 Screenshots

### Homepage
![Homepage](screenshots/Homepage.png)

### Products Page
![Products Page](screenshots/Products%20page.png)

### Product Details
![Product Details](screenshots/Product%20details.png)

### Shopping Cart
![Shopping Cart](screenshots/Shopping%20cart.png)

### Checkout
![Checkout](screenshots/Checkout.png)

