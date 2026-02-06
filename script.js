const products = [
  {
    image:
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800",
    alt: "Laptop",
    details: ["Laptop", "Intel i5", "8 GB RAM", "512 GB SSD"],
  },
  {
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800",
    alt: "Smartphone",
    details: ["Smartphone", "6 GB RAM", "128 GB Storage", "5000 mAh Battery"],
  },
  {
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800",
    alt: "Headphones",
    details: [
      "Wireless Headphones",
      "Bluetooth 5.0",
      "Noise Cancellation",
      "20 hrs Backup",
    ],
  },
];

const tableBody = document.getElementById("tableBody");

function createRow(product) {
  const tr = document.createElement("tr");

  // Image cell
  const imgTd = document.createElement("td");
  imgTd.setAttribute("data-label", "Image");

  const img = document.createElement("img");
  img.className = "product-img";
  img.src = product.image;
  img.alt = product.alt;

  imgTd.appendChild(img);

  // Details cell
  const detailsTd = document.createElement("td");
  detailsTd.setAttribute("data-label", "Details (List)");

  const ul = document.createElement("ul");

  product.details.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    ul.appendChild(li);
  });

  detailsTd.appendChild(ul);

  // Append cells
  tr.appendChild(imgTd);
  tr.appendChild(detailsTd);

  return tr;
}

// Render all rows
products.forEach((product) => {
  tableBody.appendChild(createRow(product));
});
