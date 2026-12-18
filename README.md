# Musicose

Musicose is an online store for audio products: true wireless earbuds, Bluetooth headphones, wired headphones and speakers.
We also partnered with a smartwatch brand, so smart watches are sold on the website too.

Shoppers can browse by category, filter and sort products, add them to a cart, apply coupons, enter a delivery address and place an order.
Admins get a separate admin panel to manage products and users.

![Musicose home page](public/redme/home.png)

## Live demo

- [Musicose](https://musicose.vercel.app/)

## Demo admin account

```
Email:    tony@gmail.com
Password: tony
```

Tony owns the smartwatch brand. In his admin panel he can add, edit and delete smart watch products only. He has no access to Musicose's audio products.

The Musicose owner can add, edit and delete every product (audio and watches), because they own the website.

- Only admin users see the **Open Admin Panel** option in the user menu. Normal users never see it and cannot open the admin pages.
- An admin can also use the store like a normal user, for example to place an order.

## Team members

- [Akshay Kadu](https://github.com/akshaykadu24)
- [Revati Junghare](https://github.com/RevatiJunghare)
- [Preeti Bildani](https://github.com/Preetibildani)
- [Aakarsh Patel](https://github.com/aakarshpatel84)

## Features

### Store (user side)

- **New look**: new Musicose logo, redesigned navbar with a categories menu, search bar and cart badge, redesigned footer
- **Home page**: banner carousel, Daily Deals row with a countdown timer, smart watch carousel and an "Explore More" collections slider
- **Search**: live search in the navbar that shows matching products as you type (also works on mobile)
- **Category pages**: True Wireless Earbuds, Bluetooth Headphones, Wired Headphones, Speakers and Smart Watches
  - search inside the category
  - price filters: Under ₹1,000, ₹1,000 – ₹2,000, ₹2,000 – ₹5,000, Above ₹5,000
  - sort by Featured, Price (low to high / high to low), Top Rated, Name (A to Z)
  - product cards with discount badge, rating, key features, "You save" amount and the best coupon for that product
- **Product page**: image gallery, price and savings, key features, Add to cart / Buy now, pincode delivery check and "You may also like" products
- **Login / Signup popup**: one popup with Log in and Sign up tabs and a success message after login
- **Login required popup**: if a guest clicks Add to cart or the cart icon, they are asked to log in first
- **Cart**: change quantity, remove items, order summary with MRP, discount, coupon and total savings
- **Coupons**: MUSICOSE10, MUSICOSE20, MUSICOSE30 and MUSICOSE50. Each coupon unlocks at a minimum cart value, and the cart shows how much more you need to add to unlock the next one
- **Checkout**: Cart → Address → Payment steps, address form with validation
- **Payment (demo)**: Credit / Debit card, UPI or Cash on delivery. No real payment is made and card details are never stored
- **Order confirmation**: order ID, items, payment method, total, savings, delivery address and estimated delivery date
- **Responsive**: works on mobile, tablet and desktop

### Admin panel

- Dark admin navbar with All Products, Add Product, All Users, My Profile, Store and Logout
- **Products**: stats (total products, categories, average price, average discount), search by name or ID, filter by category, sort, pagination
- **Edit product**: popup form with a live preview. Save is enabled only after something changes
- **Delete product**: asks for confirmation before deleting
- **Add product**: form with a live "store preview" card, automatic discount calculation and a progress bar for required fields. Saves who added the product and when
- **Users**: stats (total users, customers, admins, joined in the last 30 days), search, filter by role, sort, pagination, copy user ID, delete user
- **My Profile**: account details and admin shortcuts

## Tech stack

**Frontend:** React 18, Redux (redux-thunk), React Router v6, Chakra UI, Axios, Swiper / React Slick, React Icons

**Backend:** Node.js, Express.js, MongoDB (Atlas), Mongoose, JWT, bcrypt

**Hosting:** Frontend on Vercel, backend on Render

## Run the project locally

Clone the repository first.

### Backend

```bash
cd backend
npm install
npm run server
```

Create `backend/.env` with:

```
url=<your MongoDB Atlas connection string>
port=<port number, for example 8080>
```

### Frontend

```bash
npm install
npm start
```

Create `.env` in the project root with:

```
REACT_APP_MUSICOSE_API=<backend URL, for example http://localhost:8080>
```

The app opens at `http://localhost:3000`. Log in as an admin to see the admin panel.

### API routes

| Method | Route | Use |
| --- | --- | --- |
| POST | `/user/register` | Sign up |
| POST | `/user/login` | Log in (returns a JWT) |
| GET | `/user` | All users (admin) |
| DELETE | `/user/delete/:id` | Delete a user (admin) |
| GET | `/products` | All products |
| GET | `/search?search=` | Search products |
| GET | `/adminProduct` | Admin product list |
| POST | `/adminProduct/create` | Add a product |
| PATCH | `/adminProduct/update/:id` | Update a product |
| DELETE | `/adminProduct/delete/:id` | Delete a product |
| GET | `/cart` | Get the logged-in user's cart |
| POST | `/cart/create/:id` | Add a product to the cart |
| PATCH | `/cart/update/:id` | Change quantity |
| DELETE | `/cart/delete/:id` | Remove from cart |
| DELETE | `/cart/clear` | Empty the cart after an order |

## User flow

1. Open the home page
2. Log in or sign up
3. Browse a category, or search for a product
4. Open a product to see its details
5. Add the product to the cart
6. Change quantity or remove items, and apply a coupon
7. Enter the delivery address
8. Choose a payment method and place the order
9. See the order confirmation

## Screenshots

### Store (user side)

#### Home page
![Home page](public/redme/home.png)

#### Login / Signup popup
![Login popup](public/redme/login-modal.png)

#### Login success message
![Login success](public/redme/login-success.png)

#### Navbar after login (admin user menu)
![Logged-in navbar with user menu](public/redme/navbar-loggedin-menu.png)

#### Guest clicks Add to cart: asked to log in first
![Login required popup](public/redme/guest-login-required.png)

#### Category page: True Wireless Earbuds
![Earbuds category page](public/redme/earbuds.png)

#### Category page: Smart Watches
![Smart watches category page](public/redme/watch.png)

#### Product page
![Single product page](public/redme/single-product.png)

#### Cart with coupons
![Cart page](public/redme/cart.png)

#### Coupon applied
![Coupon applied](public/redme/cart-coupon.png)

#### Checkout: delivery address
![Checkout page](public/redme/checkout.png)

#### Payment
![Payment page](public/redme/payment-upi.png)

#### Order confirmation
![Thank you page](public/redme/thank-you.png)

#### Mobile view

<p>
  <img src="public/redme/mobile-home.png" alt="Mobile home page" width="300" />
  &nbsp;&nbsp;
  <img src="public/redme/mobile-earbuds.png" alt="Mobile category page" width="300" />
</p>

### Admin panel

#### All products
![Admin products page](public/redme/admin-products.png)

#### Edit product
![Edit product popup](public/redme/admin-edit-product.png)

#### Add product with live preview
![Add product page](public/redme/admin-add-product.png)

#### All users (names and emails blurred)
![Admin users page](public/redme/admin-users.png)

#### My profile
![Admin profile page](public/redme/admin-profile.png)

## Thank you

Thank you for taking the time to visit our project. We built it with a lot of effort and hope you enjoy it.

_<p align="center"><sub>- README designed by <a href="https://github.com/akshaykadu24">Akshay Kadu</a> -</sub></p>_
