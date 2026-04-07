using System;
using System.Collections.Generic;


public abstract class Person
{
    public string Name { get; set; }
    public int Age { get; set; }
    
    public Person(string name, int age)
    {
        Name = name;
        Age = age;
    }
    
    public abstract void DisplayInfo();
}


public class Teacher : Person
{
    public string Subject { get; set; }
    
    public Teacher(string name, int age, string subject) : base(name, age)
    {
        Subject = subject;
    }
    
    public override void DisplayInfo()
    {
        Console.WriteLine($"Преподаватель: {Name}, Возраст: {Age}, Предмет: {Subject}");
    }
}


public class Student : Person
{
    public int StudentID { get; set; }
    
    public Student(string name, int age, int studentID) : base(name, age)
    {
        StudentID = studentID;
    }
    
    public override void DisplayInfo()
    {
        Console.WriteLine($"Студент: {Name}, Возраст: {Age}, ID: {StudentID}");
    }
}


public class Course
{
    public string CourseName { get; set; }
    public Teacher CourseTeacher { get; set; } 
    public List<Student> Students { get; set; } 
    
    public Course(string courseName, Teacher teacher)
    {
        CourseName = courseName;
        CourseTeacher = teacher;
        Students = new List<Student>();
        
        
    }
    
    public void AddStudent(Student student)
    {
        Students.Add(student);
    }
    
    public void DisplayCourseInfo()
    {
        Console.WriteLine($"Курс: {CourseName}, Преподаватель: {CourseTeacher.Name}");
        Console.WriteLine("Список студентов:");
        foreach (var student in Students)
        {
            Console.WriteLine($" - {student.Name}");
        }
    }
}


class Program
{
    static void Main()
    {
        Teacher teacher = new Teacher("Иван Петров", 40, "Математика");
        
        
        Course mathCourse = new Course("Алгебра", teacher);
        mathCourse.AddStudent(student1);
        mathCourse.AddStudent(student2);
        
        mathCourse.DisplayCourseInfo();
    }
}
