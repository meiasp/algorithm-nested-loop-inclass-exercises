/* 
ให้เขียน Function ที่ชื่อว่า multiplyByTwo ซึ่งมีคุณสมบัติต่อไปนี้
    - รับ Parameter 1 ตัวคือ matrix
        1. matrix เป็น Array 2 มิติที่บรรจุ Array ไว้
    - Function นี้จะนำตัวเลขแต่ละตัวที่บรรจุไว้ใน matrix มาคูณ 2 และบรรจุลงใน Array ใหม่จากนั้นจะ Return ค่า Array ใหม่ออกมา
    - เมื่อ Algorithm นี้ทำงาน จะต้องเห็นผลลัพธ์ด้านล่าง
*/

// Start coding here

const matrix = [
  [11, 22],
  [33, 44],
  [55, 66],
];

const multiplyByTwo = (matrix) => {
  let result = [];
  for (const row of matrix) {
    for (const number of row){
      result.push(number * 2);
    }
  }
  return result;
}

console.log(multiplyByTwo(matrix)); // [ 22, 44, 66, 88, 110, 132 ]
