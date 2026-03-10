// 1. Создать переменные разных типов
let myString: string = "Привет, TypeScript";
let myNumber: number = 25;
let myBoolean: boolean = true;
let numbersArray: number[] = [5, 4, 3, 5, 4];

// 2. Функция для вычисления среднего значения оценок
function getAverage(grades: number[]): number {
    let sum = 0;

    for (let grade of grades) {
        sum += grade;
    }

    return sum / grades.length;
}

// 3. Интерфейс Student
interface Student {
    id: number;
    name: string;
    age: number;
    grades: number[];
}

// 4. Объект студента
const student1: Student = {
    id: 1,
    name: "Алексей",
    age: 20,
    grades: [5, 4, 5, 3, 4]
};

console.log("Средний балл:", getAverage(student1.grades));

// 5. Класс StudentManager
class StudentManager {
    private students: Student[] = [];

    addStudent(student: Student): void {
        this.students.push(student);
    }

    showStudents(): void {
        console.log("Список студентов:");
        for (let student of this.students) {
            console.log(student);
        }
    }
}

// Использование класса
const manager = new StudentManager();

manager.addStudent(student1);

manager.addStudent({
    id: 2,
    name: "Мария",
    age: 19,
    grades: [4, 4, 5, 5]
});

manager.showStudents();

// 6. Универсальная (generic) функция
function printData<T>(data: T): void {
    console.log("Данные:", data);
}

printData<string>("Hello");
printData<number>(123);
printData<Student>(student1);