//ถ้าโจทย์ต้องการใช้ตัวเลขทำอะไรซักอย่างให้ใช้ for loop
const generatePattern = (size) => {
    let row = ""; //สร้างตัวแปรชื่อ row เพื่อเก็บค่าของแต่ละแถว
    let result = ""; 
    for(let i = 1; i <= size; i++){ //สร้างแถว ถ้าเปน 3 แปลว่าเริ่มนับจากแถวที่ 1 ถึง 3
        for(let j = 1; j <= i; j++){ //สร้างช่องว่าง
            if(i <= j){
                row+="* ";
            }
        }
        result+= row + "\n"; // \n เอาไว้เว้นบรรทัด
    }
    return result;
}

console.log(generatePattern(3)); 
/* 

* * * 
* * 
*  

*/ 
console.log(generatePattern(5)); 
/*

* * * * * 
* * * * 
* * * 
* * 
* 

*/