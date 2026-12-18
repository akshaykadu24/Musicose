# Musicose

An online store for earbuds, headphones, speakers and smart watches, with a separate admin panel to manage products and users.

**Live demo:** [musicose.vercel.app](https://musicose.vercel.app/) · **Demo admin:** `tony@gmail.com` / `tony`

![Musicose home page](public/redme/home.png)

**Jump to:** [How it works](#how-it-works) · [Set up and run](#set-up-and-run) · [Tech stack](#tech-stack)

---

## How it works

### For shoppers

1. **Browse:** pick a category or search from the navbar.
2. **Filter and sort:** by price range, price, rating or name.
3. **Open a product:** see photos, price, savings and key features.
4. **Log in or sign up:** from one popup. Guests are asked to log in when they add to cart.
5. **Cart:** change quantity and apply a coupon (MUSICOSE10 / 20 / 30 / 50, each unlocks at a minimum cart value).
6. **Checkout:** enter the address, pick Card, UPI or Cash on delivery (demo, no real payment), and see the order confirmation.

| Category page | Product page |
| --- | --- |
| ![Category page](public/redme/earbuds.png) | ![Product page](public/redme/single-product.png) |
| **Cart with coupons** | **Payment** |
| ![Cart](public/redme/cart-coupon.png) | ![Payment](public/redme/payment-upi.png) |

### Forgot password

On the login popup, click **Forgot password?** → enter your email → type the 6-digit code you get by email and a new password → log in.
The code expires in 10 minutes and allows 5 wrong tries.

![Forgot password steps](public/redme/forgot-password.png)

### For admins

Admins see **Open Admin Panel** in the user menu (normal users never see it). In the panel they can:

- search, filter, edit and delete products
- add a product with a live store preview
- view and delete users, and see their own profile

Tony is the smartwatch partner, so he manages smart watch products only. The Musicose owner manages all products.

| Products | Add product |
| --- | --- |
| ![Admin products](public/redme/admin-products.png) | ![Add product](public/redme/admin-add-product.png) |

<details>
<summary><b>More screenshots</b></summary>

| | |
| --- | --- |
| **Login popup** ![Login](public/redme/login-modal.png) | **Guest asked to log in** ![Login required](public/redme/guest-login-required.png) |
| **Smart watches** ![Watches](public/redme/watch.png) | **Cart** ![Cart](public/redme/cart.png) |
| **Checkout** ![Checkout](public/redme/checkout.png) | **Order confirmation** ![Thank you](public/redme/thank-you.png) |
| **Edit product** ![Edit product](public/redme/admin-edit-product.png) | **Users (names blurred)** ![Users](public/redme/admin-users.png) |
| **Admin profile** ![Profile](public/redme/admin-profile.png) | **User menu** ![User menu](public/redme/navbar-loggedin-menu.png) |
| **Mobile** <img src="public/redme/mobile-home.png" width="220" /> | **Mobile** <img src="public/redme/mobile-earbuds.png" width="220" /> |

</details>

---

## Set up and run

**You need:** Node.js 18+ and a MongoDB database (MongoDB Atlas or local).

The project has two repos:

- **Frontend** (this repo): [Musicose](https://github.com/akshaykadu24/Musicose), deployed on Vercel
- **Backend:** [Musicose-backend-database](https://github.com/akshaykadu24/Musicose-backend-database), deployed on Render

### 1. Backend

```bash
git clone https://github.com/akshaykadu24/Musicose-backend-database.git
cd Musicose-backend-database
npm install
npm run server
```

Create `.env` in the backend folder:

```
url=mongodb+srv://<user>:<password>@<cluster>/<db>
port=8080

# For forgot password emails (Gmail: use an App Password)
SMTP_USER=you@gmail.com
SMTP_PASS=your-app-password
```

Without `SMTP_USER` / `SMTP_PASS`, the reset code is printed in the backend console. That is fine for local testing only.

Run the backend tests with `npm test`.

### 2. Frontend

In a new terminal:

```bash
git clone https://github.com/akshaykadu24/Musicose.git
cd Musicose
npm install
npm start
```

Create `.env` in the frontend folder:

```
REACT_APP_MUSICOSE_API=http://localhost:8080
```

Open `http://localhost:3000`. To see the admin panel, sign up and choose **Admin** as the account type.

<details>
<summary><b>API routes</b></summary>

| Method | Route | Use |
| --- | --- | --- |
| POST | `/user/register` · `/user/login` | Sign up · log in (returns a JWT) |
| POST | `/user/forgot-password` | Email a 6-digit reset code |
| POST | `/user/reset-password` | Check the code and set a new password |
| GET · DELETE | `/user` · `/user/delete/:id` | All users · delete a user (admin) |
| GET | `/products` · `/search?search=` | All products · search |
| GET · POST | `/adminProduct` · `/adminProduct/create` | Admin product list · add |
| PATCH · DELETE | `/adminProduct/update/:id` · `/adminProduct/delete/:id` | Update · delete a product |
| GET · POST | `/cart` · `/cart/create/:id` | Get cart · add to cart |
| PATCH · DELETE | `/cart/update/:id` · `/cart/delete/:id` · `/cart/clear` | Change quantity · remove · empty |

</details>

---

## Tech stack

- **Frontend:** React 18, Redux, React Router, Chakra UI, Axios, Swiper
- **Backend:** Node.js, Express, MongoDB, Mongoose, JWT, bcrypt, Nodemailer
- **Hosting:** Vercel (frontend), Render (backend)

## Team

### [Akshay Kadu](https://github.com/akshaykadu24)

[Revati Junghare](https://github.com/RevatiJunghare) · [Preeti Bildani](https://github.com/Preetibildani) · [Aakarsh Patel](https://github.com/aakarshpatel84)
