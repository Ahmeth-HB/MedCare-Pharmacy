MEDCARE PHARMACY - FRONTEND DEMO
================================

TECHNOLOGIES
- HTML5
- CSS3
- JavaScript (Vanilla)
- localStorage for temporary browser demo data

HOW TO RUN
1. Extract the ZIP file.
2. Open the Pharmacy_Ordering_System folder in Visual Studio Code.
3. Open index.html in your browser, or use the VS Code Live Server extension.
4. Add sample products to cart and test the checkout form.

PROJECT STRUCTURE
Pharmacy_Ordering_System/
  index.html
  css/
    style.css
  js/
    products.js
    app.js
  README.txt

WHAT WORKS IN THIS DEMO
- Responsive pharmacy storefront
- Product catalogue, search and category filter
- Shopping cart with quantity controls and remove action
- Checkout form and demo order creation
- Demo orders stored in browser localStorage
- Contact form interface (not connected to email/backend)

IMPORTANT DATABASE / BACKEND NOTE
This is a frontend-only demonstration. localStorage is NOT a real database and
does not synchronize data between users or devices. Demo orders exist only in
the same browser profile.

For a real pharmacy system, create a backend API (for example ASP.NET Core,
PHP, Node.js) and connect it to SQL Server or MySQL. Then:
- GET /api/products       -> load products from database
- POST /api/orders        -> submit customer order
- GET /api/orders         -> admin order list (admin authentication required)
- PATCH /api/orders/{id}  -> update order status (admin authentication required)

Do NOT put database username, password, or connection strings in frontend JS.
Use server-side validation, authentication, authorization, HTTPS, and safe
handling of customer information.

PHARMACY SAFETY
The products and prices in this project are fictional sample data. Do not use
this demo as a live medicine dispensing service. A real pharmacy must verify
licensing, prescriptions where required, product authenticity, expiry dates,
stock, and applicable local laws. Avoid collecting or storing health details
unless legally and operationally necessary.
