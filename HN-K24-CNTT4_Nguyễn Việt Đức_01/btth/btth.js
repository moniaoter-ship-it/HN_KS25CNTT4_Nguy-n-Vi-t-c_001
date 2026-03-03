let food = [
  { id: 1, dishname: "phở", price: 30000, type: mónchính, },
  { id: 2, dishname: "salat", price: 25000,type: mónkhaivị, },
  { id: 3, dishname: "cháo", price: 10000, type: mónchính, },
  { id: 4, dishname: "gà", price: 50000, type: mónchính },
  { id: 5, dishname: "thạch", price: 3000, type:  móntrángmiệng, },
  { id: 6, dishname: "trà sữa", price: 4000, type: móntrángmiệng, },
  { id: 7, dishname: "cơm", price: 15000, type: mónchính ,},
];

function addmoredishes() {
  let id = Number(prompt("Nhập ID:"));
  if (food.some(t => t.id === id)) {
    alert("ID đã tồn tại, vui lòng chọn ID khác.");
    return;
  }

  food.push({ id, dishname, price, type, });
  alert(`Đã thêm món ăn ${food}`);
}


function removefood() {
  let id = dishname(prompt("Nhập món ăn cần xóa :"));
  let index = names.findIndex(t => t.dishname === dishname);

  if (index === -1) return alert("tên món ăn không tồn tại!");

  let confirmDelete = prompt("Xóa món ăn này? (có/không)");
  if (confirmDelete.toLowerCase() === "có") {
    dishname.splice(index, 1);
    alert("xóa món ăn thành công!");
  }
}

function viewAll() {
  console.log(food);
}

