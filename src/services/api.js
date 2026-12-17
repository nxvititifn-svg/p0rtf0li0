import axios from 'axios';

const API_BASE_URL = 'http://localhost:3000';
const TOKEN_KEY = 'auth_token';
const USER_KEY = 'auth_user';

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function getStoredUser() {
  try {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function saveAuth(token, user) {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
  }
  if (user) {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  }
  window.dispatchEvent(new Event('auth-change'));
}

export function clearAuth() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
  window.dispatchEvent(new Event('auth-change'));
}

export function validateLevelAge(level, age) {
  if (age === '' || age === undefined || age === null) return null;
  const numAge = Number(age);
  if (Number.isNaN(numAge)) {
    return 'ასაკი უნდა იყოს რიცხვი';
  }
  if (level === 'junior' && (numAge < 12 || numAge > 18)) {
    return 'Junior-ის ასაკი უნდა იყოს 12-დან 18 წლამდე';
  }
  if (level === 'senior' && numAge < 18) {
    return 'Senior-ის ასაკი არ შეიძლება იყოს 18 წელზე ნაკლები';
  }
  return null;
}

const api = axios.create({
  baseURL: API_BASE_URL,
});

api.interceptors.request.use(
  (config) => {
    const token = getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const url = error.config?.url || '';
    const isAuthEndpoint = url.includes('/auth/login') || url.includes('/auth/register');

    if (status === 401 && !isAuthEndpoint) {
      clearAuth();
    }
    return Promise.reject(error);
  }
);

export default api;
