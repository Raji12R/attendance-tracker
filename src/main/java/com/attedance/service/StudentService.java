package com.attedance.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.attedance.entity.Student;
import com.attedance.repository.StudentRepository;

@Service
public class StudentService {
    @Autowired
    private StudentRepository studentRepository;

    public Student addStudent(Student student){
        return studentRepository.save(student);
    }
    public List<Student>getAllStudents(){
        return studentRepository.findAll();
    }
    public Student updateStudent(Long id,Student student){
        Student existingStudent= studentRepository.findById(id).orElse(null);
        if (existingStudent != null){
            existingStudent.setName(student.getName());
            existingStudent.setDepartment(student.getDepartment());
            existingStudent.setYear(student.getYear());

            return studentRepository.save(existingStudent);
        }
        return null;
    }
    public void deleteStudent(Long id){
        studentRepository.deleteById(id);
    }
}
