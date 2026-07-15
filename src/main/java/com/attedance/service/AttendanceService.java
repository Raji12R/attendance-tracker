package com.attedance.service;

import java.time.LocalDate;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.attedance.entity.Attendance;
import com.attedance.repository.AttendanceRepository;

@Service
public class AttendanceService {

    @Autowired
    private AttendanceRepository attendanceRepository;

    public Attendance markAttendance(Attendance attendance) {
        attendance.setDate(LocalDate.now());
        return attendanceRepository.save(attendance);
    }

    public List<Attendance> getAllAttendance() {
        return attendanceRepository.findAll();
    }

    public List<Attendance> getAttendanceByStudent(Long studentId) {
        return attendanceRepository.findByStudentId(studentId);
    }
    public Attendance updateAttendance(Long id, Attendance attendance) {

    Attendance existingAttendance = attendanceRepository.findById(id).orElse(null);

    if (existingAttendance != null) {

        existingAttendance.setStatus(attendance.getStatus());
        existingAttendance.setStudentId(attendance.getStudentId());

        return attendanceRepository.save(existingAttendance);
    }

    return null;
    }
    public void deleteAttendance(Long id) {
    attendanceRepository.deleteById(id);
}
}