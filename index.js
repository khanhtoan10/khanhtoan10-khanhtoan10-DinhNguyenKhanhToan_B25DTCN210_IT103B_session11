let students = [
    { id: 1, name: "Nguyễn Văn An", age: 19, score: 9.0, status: "active" },
    { id: 2, name: "Nguyễn Văn Bằng", age: 22, score: 5.0, status: "active" },
    { id: 3, name: "Nguyễn Văn Công", age: 39, score: 2.0, status: "inactive" },
    { id: 4, name: "Lê Thành Đạt", age: 29, score: 5.0, status: "inactive" }
];

let nextId = 5;


const createStudent = () => {
    let name = prompt("Mời nhập tên:");
    if (!name || name.trim() === "") {
        alert("Tên không hợp lệ!");
        return;
    }

    let age = Number(prompt("Mời nhập tuổi:"));
    if (isNaN(age) || age <= 0) {
        alert("Tuổi không hợp lệ!");
        return;
    }

    let score = Number(prompt("Mời nhập điểm:"));
    if (isNaN(score) || score < 0 || score > 10) {
        alert("Điểm không hợp lệ!");
        return;
    }

    let status = prompt("Mời nhập trạng thái (active/inactive):");
    if (!status || (status !== "active" && status !== "inactive")) {
        alert("Trạng thái không hợp lệ!");
        return;
    }

    let newStudent = {
        id: nextId++,
        name: name.trim(),
        age,
        score,
        status
    };

    students.push(newStudent);
    alert("Thêm sinh viên thành công!");
    console.table(students);
};


const readAllStudent = () => {
    if (students.length === 0) {
        alert("Danh sách trống!");
        return;
    }

    let output = "DANH SÁCH SINH VIÊN:\n";
    students.forEach(s => {
        output += `ID:${s.id} | ${s.name} | Age:${s.age} | Điểm:${s.score} | ${s.status}\n`;
    });

    alert(output);
};


const filterScholarship = () => {
    let list = students.filter(s => s.score > 8);

    if (list.length === 0) {
        alert("Không có sinh viên đạt học bổng.");
        return;
    }

    let output = "SINH VIÊN ĐẠT HỌC BỔNG:\n";
    list.forEach(s => {
        output += `ID:${s.id} | ${s.name} | Điểm:${s.score}\n`;
    });

    alert(output);
};


const updateStudent = (findId) => {
    let student = students.find(s => s.id === findId);

    if (!student) {
        alert("Không tìm thấy sinh viên!");
        return;
    }

    let newName = prompt(`Tên mới (${student.name}):`);
    if (!newName || newName.trim() === "") {
        alert("Tên không hợp lệ!");
        return;
    }

    let newScore = Number(prompt(`Điểm mới (${student.score}):`));
    if (isNaN(newScore) || newScore < 0 || newScore > 10) {
        alert("Điểm không hợp lệ!");
        return;
    }

    student.name = newName.trim();
    student.score = newScore;

    alert("Cập nhật thành công!");
};


const deleteStudent = () => {
    const id = Number(prompt("Nhập ID cần xóa:"));
    const initialLength = students.length;

    students = students.filter(s => s.id !== id);

    if (students.length === initialLength) {
        alert("Không tìm thấy sinh viên!");
    } else {
        alert("Xóa thành công!");
        console.table(students);
    }
};


const complianceVerification = () => {
    let hasAdult = students.some(s => s.age >= 18);
    let allActive = students.every(s => s.status === "active");

    alert(`
Có ít nhất 1 sinh viên >=18 tuổi: ${hasAdult}
Tất cả sinh viên đều active: ${allActive}
    `);
};


const academicStatistics = () => {
    if (students.length === 0) {
        alert("Danh sách trống!");
        return;
    }

    let avgScore = students.reduce((sum, s) => sum + s.score, 0) / students.length;

    alert(`Điểm trung bình: ${avgScore.toFixed(2)}`);
};


const dataNormalization = () => {
    let normalizedList = students.map(s => ({
        ...s,
        name: s.name.toUpperCase()
    }));

    console.table(normalizedList);
    alert("Đã chuẩn hóa tên (Xem console)");
};


let choice;

while (choice !== 9) {
    choice = Number(prompt(`
1. Create Student
2. Read All Students
3. Filter Scholarship
4. Update Student
5. Delete Student
6. Compliance Verification
7. Academic Statistics
8. Data Normalization
9. Exit
`));

    switch (choice) {
        case 1:
            createStudent();
            break;
        case 2:
            readAllStudent();
            break;
        case 3:
            filterScholarship();
            break;
        case 4:
            let findId = Number(prompt("Nhập ID cần cập nhật:"));
            updateStudent(findId);
            break;
        case 5:
            deleteStudent();
            break;
        case 6:
            complianceVerification();
            break;
        case 7:
            academicStatistics();
            break;
        case 8:
            dataNormalization();
            break;
        case 9:
            alert("Thoát chương trình!");
            break;
        default:
            alert("Lựa chọn không hợp lệ!");
    }
}