// src/components/StudentForm.tsx
import {
  Button,
  MenuItem,
  Select,
  SelectChangeEvent,
  TextField,
} from '@mui/material';
import React, { useEffect, useState } from 'react';
import type { Student } from '../utils/types';
import { useDispatch, useSelector } from 'react-redux';
import { addStudent, updateStudent, setEditingStudent } from '../store/reducer/reducer';
import type { RootState, AppDispatch } from '../store/store';

type InputChangeEvent = React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>;
type FormChangeEvent = InputChangeEvent | SelectChangeEvent<string>;

const defaultForm = (): Student => ({
  id: '',
  name: '',
  age: 0,
  gender: 'Nam',
  birthday: '',
  hometown: '',
  address: '',
});

const StudentForm: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const editingStudent = useSelector((state: RootState) => state.editingStudent);
  const students = useSelector((state: RootState) => state.students);

  const [form, setForm] = useState<Student>(defaultForm());
  const [errors, setErrors] = useState<{ [k: string]: string }>({});

  useEffect(() => {
    if (editingStudent) {
      setForm(editingStudent);
      setErrors({});
    } else {
      setForm(defaultForm());
      setErrors({});
    }
  }, [editingStudent]);

  const handleChange = (e: any) => {
    const name = e.target.name as keyof Student;
    const value = e.target.value;
    // age number
    setForm((prev) => ({ ...prev, [name]: name === 'age' ? (value === '' ? '' : Number(value)) : value }));
  };

  const validate = (): boolean => {
    const errs: { [k: string]: string } = {};
    if (!form.id || !form.id.trim()) errs.id = 'Mã sinh viên không được để trống';
    if (!form.name || !form.name.trim()) errs.name = 'Tên sinh viên không được để trống';
    if (!form.age || form.age <= 0) errs.age = 'Tuổi phải lớn hơn 0';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;

    if (editingStudent) {
      // update
      dispatch(updateStudent(form));
    } else {
      // check duplicate id
      if (students.some((s) => s.id === form.id)) {
        alert('Mã sinh viên đã tồn tại!');
        return;
      }
      dispatch(addStudent(form));
    }

    // clear editing and form
    dispatch(setEditingStudent(null));
    setForm(defaultForm());
  };

  const handleCancel = () => {
    dispatch(setEditingStudent(null));
    setForm(defaultForm());
  };

  return (
    <div className="w-1/3 p-4 border rounded-xl shadow">
      <h2 className="font-semibold mb-4">{editingStudent ? 'Sửa Thông Tin Sinh Viên' : 'Thêm Sinh Viên'}</h2>
      <div className="flex flex-col gap-4">
        <TextField
          label="Mã sinh viên"
          name="id"
          value={form.id}
          onChange={handleChange}
          fullWidth
          error={!!errors.id}
          helperText={errors.id}
          disabled={!!editingStudent}
        />
        <TextField
          label="Tên sinh viên"
          name="name"
          value={form.name}
          onChange={handleChange}
          fullWidth
          error={!!errors.name}
          helperText={errors.name}
        />
        <TextField
          label="Tuổi"
          name="age"
          type="number"
          value={form.age as any}
          onChange={handleChange}
          fullWidth
          error={!!errors.age}
          helperText={errors.age}
        />
        <Select name="gender" value={form.gender} onChange={(e) => handleChange(e)} displayEmpty>
          <MenuItem value="Nam">Nam</MenuItem>
          <MenuItem value="Nữ">Nữ</MenuItem>
        </Select>
        <TextField
          type="date"
          label="Ngày sinh"
          name="birthday"
          value={form.birthday ?? ''}
          onChange={handleChange}
          fullWidth
          InputLabelProps={{ shrink: true }}
        />
        <TextField
          label="Quê quán"
          name="hometown"
          value={form.hometown ?? ''}
          onChange={handleChange}
          fullWidth
        />
        <TextField
          label="Địa chỉ"
          name="address"
          value={form.address ?? ''}
          onChange={handleChange}
          fullWidth
        />
        <div className="flex gap-2">
          <Button variant="contained" color="primary" onClick={handleSubmit}>
            {editingStudent ? 'Cập nhật' : 'Thêm mới'}
          </Button>
          {editingStudent && (
            <Button variant="outlined" color="secondary" onClick={handleCancel}>
              Hủy
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default StudentForm;
