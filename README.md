# Products API

This project is intended for learning purposes

REST API პროექტი Node.js და Express-ის გამოყენებით.  
API მუშაობს ფაილურ სისტემაზე (`products.json`) და უზრუნველყოფს პროდუქტების მართვას (CRUD).

REST API project built with Node.js and Express.  
The API uses a file-based storage (`products.json`) and provides full CRUD functionality for products.

---

## 🚀 Features / ფუნქციონალი

- CRUD operations on products (Create, Read, Update, Delete)
- Validation (`name` and `price` are required)
- Avoid duplicate products
- `createdAt` and `updatedAt` fields
- Purchase a product (reduce `stock`)
- Count the number of products
- Find the most expensive product
- Get the last added product
- Create a backup copy of the data

---

## 📌 API Routes / როუტები

### GET

- **GET /products**  
  Get all products  
  ყველა პროდუქტის მიღება

- **GET /products/count**  
  Get total product count  
  პროდუქტების რაოდენობა

- **GET /products/most-expensive**  
  Get most expensive product  
  ყველაზე ძვირიანი პროდუქტი

- **GET /products/latest**  
  Get latest added product  
  ბოლოს დამატებული პროდუქტი

---

### POST

- **POST /products**  
  Add new product  
  ახალი პროდუქტის დამატება

- **POST /products/buy/:id**  
  Buy product (stock -1)  
  პროდუქტის შეძენა (რაოდენობა -1)

---

### PUT / PATCH

- **PUT /products/:id**  
  Full update of product  
  პროდუქტის სრული განახლება

- **PATCH /products/:id**  
  Partial update of product  
  პროდუქტის ნაწილობრივი განახლება

---

### DELETE

- **DELETE /products/delete-all**  
  Delete all products  
  ყველა პროდუქტის წაშლა

- **DELETE /products/:id**  
  Delete product  
  პროდუქტის წაშლა

---

## Product Model Example / მონაცემის მაგალითი:

```json
{
  "id": 1700000000000,
  "name": "Phone",
  "price": 1200,
  "stock": 10,
  "createdAt": "2025-01-01T12:00:00.000Z",
  "updatedAt": "2025-01-02T10:30:00.000Z"
}
```

## Validation Rules / ვალიდაციის წესები

- **name** and **price** fields are required  
  name და price ველების შევსება სავალდებულოა

- **price** must be a positive number  
  price უნდა იყოს დადებითი რიცხვი

- Products with **duplicate names** are not allowed  
  პროდუქტები ერთნაირი სახელებით დაუშვებელი არიან

---

## Data Storage / მონაცემების შენახვა

- Data is stored in `products.json`  
  მონაცემები ინახება `products.json` ფაილში

- Before every update, a **backup file** is created  
  განახლების წინ ყოველთვის იქმნება **ბექაპი**  
  Format: `products_backup_<timestamp>.json`  
  ფორმატი: `products_backup_<timestamp>.json`

---

## 🚀 Run the project / გაშვება

1. Install **Node.js**

2. Initialize **npm**:

```bash
npm init
```

3. Install **Express**:

```bash
npm install express
```

4. Run:

```bash
node app.js
```

---

## 📝 Technologies Used / გამოყენებული ტექნოლოგიები

- **Node.js**
- **Express**
- **File System (fs)**
- **JavaScript**

---
