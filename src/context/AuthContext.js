import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';

const AuthContext = createContext();

const initialState = {
  users: JSON.parse(localStorage.getItem('users')) || [],
  currentUser: JSON.parse(localStorage.getItem('currentUser')) || null,
  notes: JSON.parse(localStorage.getItem('notes')) || [],
  page: 'login',
  notification: null,
};

function reducer(state, action) {
  switch (action.type) {
    case 'SIGNUP': {
      const newUser = { id: uuidv4(), ...action.payload, createdAt: new Date().toISOString() };
      const users = [...state.users, newUser];
      return { ...state, users, currentUser: newUser, page: 'notes' };
    }
    case 'LOGIN':
      return { ...state, currentUser: action.payload, page: 'notes' };
    case 'LOGOUT':
      return { ...state, currentUser: null, page: 'login' };
    case 'ADD_NOTE': {
      const note = {
        id: uuidv4(),
        userId: state.currentUser.id,
        title: action.payload.title,
        content: action.payload.content,
        color: action.payload.color || '#ffffff',
        createdAt: new Date().toISOString(),
      };
      return { ...state, notes: [note, ...state.notes] };
    }
    case 'DELETE_NOTE':
      return { ...state, notes: state.notes.filter(n => n.id !== action.payload) };
    case 'UPDATE_PROFILE': {
      const users = state.users.map(u => u.id === state.currentUser.id ? { ...u, ...action.payload } : u);
      const currentUser = { ...state.currentUser, ...action.payload };
      return { ...state, users, currentUser };
    }
    case 'SET_PAGE':
      return { ...state, page: action.payload };
    case 'SET_NOTIFICATION':
      return { ...state, notification: action.payload };
    default:
      return state;
  }
}

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => { localStorage.setItem('users', JSON.stringify(state.users)); }, [state.users]);
  useEffect(() => { localStorage.setItem('currentUser', JSON.stringify(state.currentUser)); }, [state.currentUser]);
  useEffect(() => { localStorage.setItem('notes', JSON.stringify(state.notes)); }, [state.notes]);

  useEffect(() => {
    if (state.notification) {
      const t = setTimeout(() => dispatch({ type: 'SET_NOTIFICATION', payload: null }), 2500);
      return () => clearTimeout(t);
    }
  }, [state.notification]);

  const signup = (name, email, password) => {
    if (state.users.find(u => u.email === email)) {
      dispatch({ type: 'SET_NOTIFICATION', payload: { msg: 'Email already registered!', type: 'error' } });
      return false;
    }
    dispatch({ type: 'SIGNUP', payload: { name, email, password } });
    dispatch({ type: 'SET_NOTIFICATION', payload: { msg: `Welcome, ${name}!`, type: 'success' } });
    return true;
  };

  const login = (email, password) => {
    const user = state.users.find(u => u.email === email && u.password === password);
    if (!user) {
      dispatch({ type: 'SET_NOTIFICATION', payload: { msg: 'Invalid email or password!', type: 'error' } });
      return false;
    }
    dispatch({ type: 'LOGIN', payload: user });
    dispatch({ type: 'SET_NOTIFICATION', payload: { msg: `Welcome back, ${user.name}!`, type: 'success' } });
    return true;
  };

  const logout = () => {
    dispatch({ type: 'LOGOUT' });
  };

  const addNote = (title, content, color) => {
    dispatch({ type: 'ADD_NOTE', payload: { title, content, color } });
    dispatch({ type: 'SET_NOTIFICATION', payload: { msg: 'Note created!', type: 'success' } });
  };

  const deleteNote = (id) => {
    dispatch({ type: 'DELETE_NOTE', payload: id });
    dispatch({ type: 'SET_NOTIFICATION', payload: { msg: 'Note deleted!', type: 'error' } });
  };

  const updateProfile = (data) => {
    dispatch({ type: 'UPDATE_PROFILE', payload: data });
    dispatch({ type: 'SET_NOTIFICATION', payload: { msg: 'Profile updated!', type: 'success' } });
  };

  const setPage = (page) => dispatch({ type: 'SET_PAGE', payload: page });

  const userNotes = state.notes.filter(n => state.currentUser && n.userId === state.currentUser.id);

  return (
    <AuthContext.Provider value={{
      ...state, userNotes,
      signup, login, logout, addNote, deleteNote, updateProfile, setPage,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);