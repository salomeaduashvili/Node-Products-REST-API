import express from "express";
import fs from "fs";

const app = express();

app.use(express.json());

app.get("/products", (req, res) => {
  const products = JSON.parse(fs.readFileSync("products.json", "utf-8"));

  res.json(products);
});

/*დათვალეთ პროდუქტების რაოდენობა – დაამატეთ როუტი GET /products/count,
 რომელიც დააბრუნებს პროდუქტების საერთო რაოდენობას.*/

app.get("/products/count", (req, res) => {
  const products = JSON.parse(fs.readFileSync("products.json", "utf-8"));
  const count = products.length;

  res.json({
    count,
  });
});

/*იპოვეთ ყველაზე ძვირიანი პროდუქტი – დაამატეთ როუტი GET /products/most-expensive,
რომელიც დააბრუნებს ყველაზე ძვირადღირებულ პროდუქტს.*/

app.get("/products/most-expensive", (req, res) => {
  const products = JSON.parse(fs.readFileSync("products.json", "utf-8"));
  if (products.length === 0) {
    return res.status(404).json({ message: "Products not found" });
  }

  let product = products[0];
  let max = product.price;

  for (let i = 1; i < products.length; i++) {
    if (products[i].price > max) {
      product = products[i];
    }
  }

  res.json({
    mostExpensive: product,
  });
});

/* ბოლო დამატებული პროდუქტი – დაამატეთ GET /products/latest,
რომელიც დააბრუნებს ყველაზე ბოლოს დამატებულ პროდუქტს.*/

app.get("/products/latest", (req, res) => {
  const products = JSON.parse(fs.readFileSync("products.json", "utf-8"));

  if (products.length === 0) {
    return res.status(404).json({ message: "Products not found" });
  }

  let product = products[0];
  let latest = new Date(product.createdAt).getTime();

  for (let i = 1; i < products.length; i++) {
    if (new Date(products[i].createdAt).getTime() > latest) {
      product = products[i];
    }
  }

  res.json({
    product,
  });
});

/*
დაუმატეთ ახალი ველი ყველა პროდუქტს – სახელად stock(აღნიშნავს პროდუქტის რაოდენობას მაგ. { "stock": 10 }).
შექმენით როუტი POST /buy/:id, რომელზე რექვესთის გაგზავნის შემდეგ მოცემული პროდუქტის stock 1-ით შემცირდებ
*/

/*(ბონუსი). პროდუქტების ფაილის სარეზერვო ასლი – სანამ products.json ფაილი განახლდება,
მისი სარეზერვო ასლი შეინახეთ products_backup.json სახით.*/

app.post("/products/buy/:id", (req, res) => {
  const products = JSON.parse(fs.readFileSync("products.json", "utf-8"));
  const productIndex = products.findIndex(
    (product) => product.id === parseInt(req.params.id)
  );

  if (productIndex === -1) {
    return res.status(404).json({ message: "Product not found" });
  }

  if (products[productIndex].stock < 1) {
    return res.status(406).json({ message: "We are out of the product" });
  }

  products[productIndex] = {
    ...products[productIndex],
    stock: products[productIndex].stock - 1,
  };

  fs.copyFileSync("products.json", `products_backup_${Date.now()}.json`);

  fs.writeFileSync("products.json", JSON.stringify(products));
  res.status(201).json({
    message: "You have successfully purchased the product.",
    data: products[productIndex],
  });
});

/*გადამოწმება მონაცემებზე – ახალი პროდუქტის დამატებისას name და price ველები
სავალდებულო უნდა იყოს. თუ კლიენტმა request-ში ეს ველები არ მიუთითა გამოუტანეთ
შემდეგი შეტყობინება: "name and price are required!"*/

/*აიცილეთ თავიდან დუბლიკატი პროდუქტები – სანამ ახალი პროდუქტი დაემატება,
შეამოწმეთ, უკვე ხომ არ არსებობს პროდუქტი იგივე სახელით. თუ არსებობს გამოიტანეთ შემდეგი შეტყობინება: "Product already exists!"*/

/*დაამატეთ დროის ველი – როცა ახალი პროდუქტი ემატება, API-მ მიანიჭოს მას createdAt ველი მიმდინარე თარიღით.*/

app.post("/products", (req, res) => {
  const products = JSON.parse(fs.readFileSync("products.json", "utf-8"));
  const newProduct = {
    id: Date.now(),
    ...req.body,
    createdAt: new Date().toISOString(),
  };
  if (!newProduct.name || !newProduct.price || newProduct.price < 0) {
    return res.status(406).json({ message: "name and price are required!" });
  }

  for (let product of products) {
    if (product.name === newProduct.name) {
      return res.status(406).json({ message: "Product already exists!" });
    }
  }

  products.push(newProduct);
  fs.copyFileSync("products.json", `products_backup_${Date.now()}.json`);

  fs.writeFileSync("products.json", JSON.stringify(products));
  res.status(201).json(newProduct);
});

app.put("/products/:id", (req, res) => {
  const products = JSON.parse(fs.readFileSync("products.json", "utf-8"));
  const productIndex = products.findIndex(
    (product) => product.id === parseInt(req.params.id)
  );

  if (productIndex === -1) {
    return res.status(404).json({ message: "Product not found" });
  }

  const newProduct = {
    ...products[productIndex],
    ...req.body,
    id: products[productIndex].id,
    createdAt: products[productIndex].createdAt,
    updatedAt: new Date().toISOString(),
  };
  products[productIndex] = newProduct;

  fs.copyFileSync("products.json", `products_backup_${Date.now()}.json`);

  fs.writeFileSync("products.json", JSON.stringify(products));
  res.status(201).json(newProduct);
});

app.patch("/products/:id", (req, res) => {
  const products = JSON.parse(fs.readFileSync("products.json", "utf-8"));
  const productIndex = products.findIndex(
    (product) => product.id === parseInt(req.params.id)
  );

  if (productIndex === -1) {
    return res.status(404).json({ message: "Product not found" });
  }

  const newProduct = {
    ...products[productIndex],
    ...req.body,
    updatedAt: new Date().toISOString(),
  };
  products[productIndex] = newProduct;

  fs.copyFileSync("products.json", `products_backup_${Date.now()}.json`);

  fs.writeFileSync("products.json", JSON.stringify(products));
  res.status(201).json(newProduct);
});

//წაშალეთ ყველა პროდუქტი – დაამატეთ ახალი როუტი DELETE /products/delete-all, რომელიც სრულად გაასუფთავებს პროდუქტების სიას.*/
app.delete("/products/delete-all", (req, res) => {
  fs.copyFileSync("products.json", `products_backup_${Date.now()}.json`);
  fs.writeFileSync("products.json", JSON.stringify([]));
  res.status(200).json({ message: "All products deleted" });
});

app.delete("/products/:id", (req, res) => {
  const products = JSON.parse(fs.readFileSync("products.json", "utf-8"));

  const newProducts = products.filter(
    (product) => product.id !== parseInt(req.params.id)
  );

  if (products.length === newProducts.length) {
    return res.status(404).json({ message: "Product not found" });
  }

  fs.copyFileSync("products.json", `products_backup_${Date.now()}.json`);

  fs.writeFileSync("products.json", JSON.stringify(newProducts));
  res.status(204).send();
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
