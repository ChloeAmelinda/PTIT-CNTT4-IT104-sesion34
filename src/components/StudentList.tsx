// src/components/StudentList.tsx
import {
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material';
import React from 'react';
import type { Student } from '../utils/types';
import { useDispatch } from 'react-redux';
import { deleteStudent, setEditingStudent } from '../store/reducer/reducer';
import type { AppDispatch } from '../store/store';

interface StudentListProps {
  students: Student[];
}

const StudentList: React.FC<StudentListProps> = ({ students }) => {
  const dispatch = useDispatch<AppDispatch>();

  return (
    <TableContainer>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>#</TableCell>
            <TableCell>Mã</TableCell>
            <TableCell>Tên</TableCell>
            <TableCell>Tuổi</TableCell>
            <TableCell>Giới tính</TableCell>
            <TableCell>Ngày sinh</TableCell>
            <TableCell>Quê quán</TableCell>
            <TableCell>Địa chỉ</TableCell>
            <TableCell>Hành động</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {students.map((s: Student, i: number) => (
            <TableRow key={s.id}>
              <TableCell>{i + 1}</TableCell>
              <TableCell>{s.id}</TableCell>
              <TableCell>{s.name}</TableCell>
              <TableCell>{s.age}</TableCell>
              <TableCell>{s.gender}</TableCell>
              <TableCell>{s.birthday ?? '-'}</TableCell>
              <TableCell>{s.hometown ?? '-'}</TableCell>
              <TableCell>{s.address ?? '-'}</TableCell>
              <TableCell>
                <div className="flex gap-2">
                  <Button
                    variant="contained"
                    color="warning"
                    onClick={() => dispatch(setEditingStudent(s))}
                  >
                    Sửa
                  </Button>
                  <Button
                    variant="contained"
                    color="error"
                    onClick={() => {
                      if (confirm('Bạn có chắc chắn muốn xóa không?')) {
                        dispatch(deleteStudent(s.id));
                      }
                    }}
                  >
                    Xóa
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
          {students.length === 0 && (
            <TableRow>
              <TableCell colSpan={9} align="center">
                Không có sinh viên
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default StudentList;
