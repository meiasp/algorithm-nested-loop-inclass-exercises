/* 
ให้เขียน Function ที่ชื่อว่า sumAllValues ซึ่งมีคุณสมบัติต่อไปนี้
    - รับ Parameter 1 ตัวคือ matrix
        1. matrix เป็น Array 2 มิติที่บรรจุ Array ไว้
    - Function นี้จะนำตัวเลขแต่ละตัวที่บรรจุไว้ใน matrix มารวมกัน แล้ว Return ค่าออกมา
    - เมื่อ Algorithm นี้ทำงาน จะต้องเห็นผลลัพธ์ด้านล่าง
*/

// Start coding here

const matrix = [
  [11, 25, 18],
  [30, 16, 12],
  [20, 15, 13],
];

const sumAllValues = (matrix) => {
  let total = 0; // reduce -> 1 value number
  for (const row of matrix){
    for(const number of row){
      total+=number;
    }
  }
  return total;
}

console.log(sumAllValues(matrix)); // 160
