// ===== ขั้นตอนที่ 1: ตรวจการเชื่อมไฟล์ =====
console.log("เชื่อมไฟล์ JavaScript สำเร็จ");

// ===== ขั้นตอนที่ 2: ตัวแปรข้อมูลส่วนตัว =====
const fullName = "สกุลชัย โสประดิษฐ์"; // แก้เป็นชื่อจริงของตัวเอง
const favoriteSubjects = ["HTML", "CSS", "JavaScript"];
let yearsOfStudy = 2; // แก้เป็นชั้นปีของตัวเอง

console.log(`ฉันชื่อ ${fullName} กำลังศึกษาปีที่ ${yearsOfStudy}`);

// ===== ขั้นตอนที่ 3: ฟังก์ชันคำนวณเกรด =====
function getGrade(score) {
  if (score >= 80) {
    return "A";
  } else if (score >= 70) {
    return "B";
  } else if (score >= 60) {
    return "C";
  } else {
    return "F";
  }
}

// ทดสอบด้วยคะแนน 5 ค่า
console.log(getGrade(95)); // A
console.log(getGrade(75)); // B
console.log(getGrade(65)); // C
console.log(getGrade(40)); // F
console.log(getGrade(85)); // A

// ตรวจค่าขอบ ต้องเป็น true ทุกบรรทัด
console.log(getGrade(80) === "A");
console.log(getGrade(79) === "B");
console.log(getGrade(70) === "B");
console.log(getGrade(69) === "C");
console.log(getGrade(60) === "C");
console.log(getGrade(59) === "F");

// ===== ขั้นตอนที่ 4: วนซ้ำแสดงรายวิชา =====
for (let i = 0; i < favoriteSubjects.length; i++) {
  console.log(`อันดับที่ ${i + 1}: ${favoriteSubjects[i]}`);
}
