// src/store/reducer/reducer.ts
import type { Student } from '../../utils/types';

export interface State {
  students: Student[];
  editingStudent: Student | null;
}

export const initialState: State = {
  students: [
    { id: 'SV001', name: 'Nguyễn Văn A', age: 20, gender: 'Nam', birthday: '2005-01-01', hometown: 'Hà Nội', address: 'Hà Nội' },
    { id: 'SV002', name: 'Nguyễn Văn B', age: 21, gender: 'Nữ', birthday: '2004-02-02', hometown: 'Hải Phòng', address: 'Hải Phòng' },
    { id: 'SV003', name: 'Nguyễn Văn C', age: 19, gender: 'Nam', birthday: '2006-03-03', hometown: 'Đà Nẵng', address: 'Đà Nẵng' },
  ],
  editingStudent: null,
};

// action types
export const ADD_STUDENT = 'ADD_STUDENT';
export const UPDATE_STUDENT = 'UPDATE_STUDENT';
export const DELETE_STUDENT = 'DELETE_STUDENT';
export const SET_EDITING_STUDENT = 'SET_EDITING_STUDENT';
export const SET_STUDENTS = 'SET_STUDENTS';

// action creators (named exports)
export const addStudent = (student: Student) => ({ type: ADD_STUDENT, payload: student });
export const updateStudent = (student: Student) => ({ type: UPDATE_STUDENT, payload: student });
export const deleteStudent = (id: string) => ({ type: DELETE_STUDENT, payload: id });
export const setEditingStudent = (student: Student | null) => ({ type: SET_EDITING_STUDENT, payload: student });
export const setStudents = (students: Student[]) => ({ type: SET_STUDENTS, payload: students });

// reducer (named and default)
export const studentReducer = (state: State = initialState, action: any): State => {
  switch (action.type) {
    case ADD_STUDENT:
      return { ...state, students: [...state.students, action.payload] };

    case UPDATE_STUDENT:
      return {
        ...state,
        students: state.students.map((s) => (s.id === action.payload.id ? action.payload : s)),
        editingStudent: null,
      };

    case DELETE_STUDENT:
      return { ...state, students: state.students.filter((s) => s.id !== action.payload) };

    case SET_EDITING_STUDENT:
      return { ...state, editingStudent: action.payload };

    case SET_STUDENTS:
      return { ...state, students: action.payload };

    default:
      return state;
  }
};

export default studentReducer;
