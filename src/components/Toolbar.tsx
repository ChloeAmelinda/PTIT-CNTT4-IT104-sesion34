// src/components/Toolbar.tsx
import { Button, TextField } from '@mui/material';
import React, { useState } from 'react';
import type { Student } from '../utils/types';

interface ToolbarProps {
  allStudents: Student[];
  onSearch: (students: Student[]) => void;
  onAddNew: () => void;
}

const Toolbar: React.FC<ToolbarProps> = ({ allStudents, onSearch, onAddNew }) => {
  const [keyword, setKeyword] = useState('');

  const handleSearch = () => {
    const k = keyword.trim().toLowerCase();
    if (!k) {
      onSearch(allStudents);
    } else {
      onSearch(allStudents.filter((s) => s.name.toLowerCase().includes(k) || s.id.toLowerCase().includes(k)));
    }
  };

  return (
    <div className="flex justify-between mb-4">
      <Button variant="contained" color="primary" onClick={onAddNew}>
        Thêm mới sinh viên
      </Button>
      <div className="flex gap-2">
        <TextField
          size="small"
          placeholder="Search by name or id"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
        />
        <Button variant="contained" onClick={handleSearch}>
          Tìm kiếm
        </Button>
      </div>
    </div>
  );
};

export default Toolbar;
