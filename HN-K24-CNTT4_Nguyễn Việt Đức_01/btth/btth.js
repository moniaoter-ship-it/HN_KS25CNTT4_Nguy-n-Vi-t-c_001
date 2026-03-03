let menu = [
  { id: "M01", name: "Gỏi cuốn", price: 30000, type: "món khai vị" },
  { id: "M02", name: "Bò lúc lắc", price: 120000, type: "món chính" },
  { id: "M03", name: "Chè đậu đỏ", price: 25000, type: "món tráng miệng" }
];

let validTypes = ["món khai vị", "món chính", "món tráng miệng"];


function showMenu() {
  console.log("===== DANH SÁCH MENU =====");
  if (menu.length === 0) {
    console.log("Menu đang trống.");
    return;
  }

  for (let i = 0; i < menu.length; i++) {
    console.log(
      "ID: " + menu[i].id +
      " | Tên: " + menu[i].name +
      " | Giá: " + menu[i].price +
      " | Loại: " + menu[i].type
    );
  }
}

function addDish() {
  let id = prompt("Nhập ID món ăn:");

  for (let i = 0; i < menu.length; i++) {
    if (menu[i].id === id) {
      alert("ID đã tồn tại, vui lòng chọn ID khác.");
      return;
    }
  }

  let name = prompt("Nhập tên món:");
  for (let i = 0; i < menu.length; i++) {
    if (menu[i].name === name) {
      alert("Tên món đã có trong menu.");
      return;
    }
  }

  let price = Number(prompt("Nhập giá món:"));
  if (isNaN(price) || price <= 0) {
    alert("Giá món ăn phải là số và lớn hơn 0.");
    return;
  }

  let type = prompt("Nhập loại món:");
  if (!validTypes.includes(type)) {
    alert("Loại món ăn không hợp lệ. Phải là một trong các giá trị: 'món khai vị', 'món chính', 'món tráng miệng'.");
    return;
  }

  menu.push({ id: id, name: name, price: price, type: type });
  alert("Đã thêm món ăn: " + name);
}

function deleteDish() {
  let name = prompt("Nhập tên món cần xóa:");

  let index = -1;
  for (let i = 0; i < menu.length; i++) {
    if (menu[i].name === name) {
      index = i;
      break;
    }
  }

  if (index === -1) {
    alert("Tên món ăn không tồn tại.");
    return;
  }

  let confirmDelete = confirm("Bạn có chắc chắn muốn xóa?");
  if (confirmDelete) {
    menu.splice(index, 1);
    alert("Xóa món ăn thành công!");
  }
}

function updateDish() {
  let name = prompt("Nhập tên món cần cập nhật:");

  let dish = null;
  for (let i = 0; i < menu.length; i++) {
    if (menu[i].name === name) {
      dish = menu[i];
      break;
    }
  }

  if (!dish) {
    alert("Tên món ăn không tồn tại!");
    return;
  }

  let newPrice = Number(prompt("Nhập giá mới:"));
  if (isNaN(newPrice) || newPrice <= 0) {
    alert("Giá món ăn phải là số và lớn hơn 0");
    return;
  }

  let newType = prompt("Nhập loại món mới:");
  if (!validTypes.includes(newType)) {
    alert("Loại món ăn không hợp lệ, phải là một trong các giá trị : món khai vị, món chính, món tráng miệng");
    return;
  }

  dish.price = newPrice;
  dish.type = newType;

  alert("Đã cập nhật món ăn: " + name);
}
