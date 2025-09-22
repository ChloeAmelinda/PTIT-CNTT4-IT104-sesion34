// src/pages/StudentManagement.tsx
import StudentForm from '../components/StudentForm';
import StudentList from '../components/StudentList';
import Toolbar from '../components/Toolbar';
import { useSelector, useDispatch } from 'react-redux';
import { useState, useEffect } from 'react';
import type { RootState, AppDispatch } from '../store/store';
import type { Student } from '../utils/types';
import { setEditingStudent } from '../store/reducer/reducer';

const StudentManagement = () => {
  const allStudents = useSelector((state: RootState) => state.students);
  const dispatch = useDispatch<AppDispatch>();
  const [filteredStudents, setFilteredStudents] = useState<Student[]>(allStudents);

  useEffect(() => {
    setFilteredStudents(allStudents);
  }, [allStudents]);

  const handleAddNew = () => {
    // clear editing student so the form becomes "add" mode
    dispatch(setEditingStudent(null));
  };

  return (
    <div className="flex gap-6 p-6">
      <div className="flex-1">
        <Toolbar allStudents={allStudents} onSearch={setFilteredStudents} onAddNew={handleAddNew} />
        <StudentList students={filteredStudents} />
      </div>
      <StudentForm />
    </div>
  );
};

export default StudentManagement;
