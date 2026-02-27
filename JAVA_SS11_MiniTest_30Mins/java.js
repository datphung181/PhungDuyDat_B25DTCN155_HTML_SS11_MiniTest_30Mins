let products = [
 { id: "P01", name: "Laptop MacBook Pro M3", price: 2000, category: "Laptop", inStock: true },
 { id: "P02", name: "Chuột không dây Logitech", price: 45, category: "Phụ kiện", inStock: true },
 { id: "P03", name: "Bàn phím cơ Keychron", price: 95, category: "Phụ kiện", inStock: false },
 { id: "P04", name: "Màn hình Dell UltraSharp", price: 450, category: "Màn hình", inStock: true },
 { id: "P05", name: "Tai nghe Sony WH-1000XM5", price: 350, category: "Phụ kiện", inStock: true }
];



function findProductById(productId) {
  let result = products.find(p => p.id === productId);

  if (result) {
    console.log("Thông tin sản phẩm:", result);
  } else {
    console.log("Không tìm thấy sản phẩm");
  }
}

let productId = prompt("Mời bạn nhập id cần tìm:");
console.log(findProductById(productId));



function checkPriceProducts(priceProducts) {
    let checkPrice = products.every(p => p.price > 0);

    if (checkPrice) {
    console.log("Dữ liệu bảng giá hợp lệ");
    } else {
    console.log("Phát hiện sản phẩm chưa cập nhật giá");
    }

}

console.log(checkPriceProducts(products));



function checkInStockProducts() {
  let catalogDisplay = products.map(p => {
    let stockStatus = p.inStock ? "Còn hàng" : "Hết hàng";
    return `${p.name} - Giá: $${p.price} | Trạng thái: ${stockStatus}`;
  });

  console.log(catalogDisplay);
}

console.log(checkInStockProducts());










