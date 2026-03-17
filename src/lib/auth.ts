
export interface UserProfile {
  username: string;
  name?: string;
  age?: number;
  occupation?: string;
  annual_income?: string;
  state?: string;
  sector_interest?: string;
}

const USER_PROFILE_KEY = 'policy_ai_user_profile';
const AUTH_TOKEN_KEY = 'policy_ai_auth_token';
const API_URL = 'http://localhost:8000';

export const getAuthToken = () => localStorage.getItem(AUTH_TOKEN_KEY);

export const setAuthToken = (token: string) => {
  localStorage.setItem(AUTH_TOKEN_KEY, token);
};

export const clearAuthToken = () => {
  localStorage.removeItem(AUTH_TOKEN_KEY);
};

export const getUserProfile = (): UserProfile | null => {
  const data = localStorage.getItem(USER_PROFILE_KEY);
  return data ? JSON.parse(data) : null;
};

export const saveUserProfileLocal = (profile: UserProfile) => {
  localStorage.setItem(USER_PROFILE_KEY, JSON.stringify(profile));
};

export const clearUserProfileLocal = () => {
  localStorage.removeItem(USER_PROFILE_KEY);
};

export const isLoggedIn = (): boolean => {
  return !!localStorage.getItem(AUTH_TOKEN_KEY);
};

export const logout = () => {
  clearAuthToken();
  clearUserProfileLocal();
};

export const fetchUserProfile = async () => {
  const token = getAuthToken();
  if (!token) return null;

  try {
    const response = await fetch(`${API_URL}/user-profile`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    if (response.ok) {
      const data = await response.json();
      saveUserProfileLocal(data);
      return data;
    }
  } catch (error) {
    console.error('Error fetching profile:', error);
  }
  return null;
};

