import api from '../../services/api';

const register = async (userData) => {
  const res = await api.post('/auth/register', userData);
  return res.data;
};

const login = async (userData) => {
  const res = await api.post('/auth/login', userData);
  if (res.data?.token) {
    localStorage.setItem('wms_user', JSON.stringify(res.data));
  }
  return res.data;
};

const logout = () => {
  localStorage.removeItem('wms_user');
};

const authService = { register, login, logout };
export default authService;
