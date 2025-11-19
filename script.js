const vegetables = ["ผักกาด", "คะน้า", "แตงกวา", "กะหล่ำปลี", "มะเขือเทศ", "พริก", "ต้นหอม", "ผักชี"];
const fruits = ["กล้วย", "ส้ม", "มะม่วง", "แตงโม", "สับปะรด", "แอปเปิ้ล", "องุ่น", "ชมพู่"];

function checkItem() {
  const input = document.getElementById("inputItem").value.trim();
  const result = document.getElementById("result");

  if (!input) {
    result.textContent = "กรุณาพิมพ์ชื่อผักหรือผลไม้ก่อนนะ!";
    result.style.color = "#333";
    return;
  }

  if (vegetables.includes(input)) {
    result.textContent = `${input} เป็น "ผัก" 🥦`;
    result.style.color = "green";
  } else if (fruits.includes(input)) {
    result.textContent = `${input} เป็น "ผลไม้" 🍎`;
    result.style.color = "orange";
  } else {
    result.textContent = `ไม่พบข้อมูลของ "${input}" 😅`;
    result.style.color = "gray";
  }
}
