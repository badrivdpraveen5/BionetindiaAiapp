
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';

import {
  mockTranslations,
  mockOnboarding,
} from '../contexts/MockContext';

// ========================================
// API CONFIGURATION
// ========================================

const API_BASE_URL = 'https://bionetindia.org/api';

const GOOGLE_API_URL =
  'https://ei4529642e.execute-api.ap-south-1.amazonaws.com/prod/api/auth/google';

// ========================================
// AXIOS INSTANCE
// ========================================

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// ========================================
// AUTH TOKEN INTERCEPTOR
// ========================================

api.interceptors.request.use(
  async (config) => {
    const token = await AsyncStorage.getItem('authToken');

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// ========================================
// RESPONSE INTERCEPTOR
// ========================================

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      await AsyncStorage.removeItem('authToken');
      await AsyncStorage.removeItem('user');

      await SecureStore.deleteItemAsync(
        'bionet_session_token'
      );

      await SecureStore.deleteItemAsync(
        'bionet_user'
      );
    }

    return Promise.reject(error);
  }
);

// ========================================
// SAVE AUTHENTICATION SESSION
// ========================================

const saveAuthSession = async (token, user) => {

  if (!token) {
    throw new Error('Authentication token is missing.');
  }

  if (!user) {
    throw new Error('User details are missing.');
  }

  // Existing application storage
  await AsyncStorage.setItem('authToken', token);

  await AsyncStorage.setItem(
    'user',
    JSON.stringify(user)
  );

  return { token, user };
};

// ========================================
// PHONE / PASSWORD LOGIN
// ========================================

export const login = async (emailOrPhone, password) => {
  try {

    const response = await api.post('/auth/login', {
      emailOrPhone,
      password,
    });

    console.log(
      'LOGIN RESPONSE =>',
      response.data
    );

    const result = response.data?.data;

    if (!result?.token || !result?.user) {
      throw new Error(
        response.data?.message ||
        'Invalid login response.'
      );
    }

    return await saveAuthSession(
      result.token,
      result.user
    );

  } catch (error) {

    console.log(
      'LOGIN ERROR =>',
      error.response?.data || error.message
    );

    throw error;
  }
};

// ========================================
// GOOGLE LOGIN API
// ========================================

export const loginWithGoogleApi = async (googleIdToken) => {
  try {

    if (!googleIdToken) {
      throw new Error('Google ID token is missing.');
    }

    console.log(
      'GOOGLE LOGIN REQUEST STARTED'
    );

    const response = await axios.post(
      GOOGLE_API_URL,
      {
        credential: googleIdToken,
      },
      {
        timeout: 30000,
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
      }
    );

    console.log(
      'GOOGLE LOGIN RESPONSE =>',
      response.data
    );

    const result = response.data?.data;

    if (
      response.data?.success !== true ||
      !result?.token ||
      !result?.user
    ) {
      throw new Error(
        response.data?.message ||
        'Google authentication failed.'
      );
    }

    const {
      token,
      user,
      profileCompletionState,
      missingRequiredFields,
    } = result;

    // Save in AsyncStorage for existing API compatibility
    await saveAuthSession(token, user);

    // Save secure backup
    await SecureStore.setItemAsync(
      'bionet_session_token',
      token
    );

    await SecureStore.setItemAsync(
      'bionet_user',
      JSON.stringify(user)
    );

    console.log(
      'GOOGLE LOGIN SUCCESS'
    );

    return {
      token,
      user,
      profileCompletionState,
      missingRequiredFields,
    };

  } catch (error) {

    console.log(
      'GOOGLE LOGIN ERROR =>',
      error.response?.data || error.message
    );

    throw error;
  }
};

// ========================================
// REGISTER API
// ========================================

export const register = async (userData) => {
  try {

    const response = await api.post(
      '/auth/register',
      userData
    );

    return response.data;

  } catch (error) {

    console.log(
      'REGISTER ERROR =>',
      error.response?.data || error.message
    );

    throw error;
  }
};

// ========================================
// LOGOUT API
// ========================================

export const logout = async () => {

  await AsyncStorage.removeItem('authToken');

  await AsyncStorage.removeItem('user');

  await SecureStore.deleteItemAsync(
    'bionet_session_token'
  );

  await SecureStore.deleteItemAsync(
    'bionet_user'
  );
};

// ========================================
// BIODIVERSITY CREATE API
// ========================================

export const createBiodiversityEntry = async (entryData) => {
  try {

    const formData = new FormData();

    formData.append(
      'commonName',
      entryData.commonName || 'Neem'
    );

    formData.append(
      'category',
      entryData.category || 'Flora'
    );

    formData.append(
      'gramPanchayat',
      entryData.gramPanchayat || 'Test GP'
    );

    formData.append(
      'scientificName',
      entryData.scientificName || 'Azadirachta indica'
    );

    formData.append(
      'localName',
      entryData.localName || 'Neem Tree'
    );

    formData.append(
      'habitat',
      entryData.habitat || 'Forest'
    );

    formData.append(
      'description',
      entryData.description || 'Test Description'
    );

    // LOCATION
    // GeoJSON coordinate order: [longitude, latitude]

    const longitude =
      entryData?.location?.coordinates?.[0] ?? 85.1;

    const latitude =
      entryData?.location?.coordinates?.[1] ?? 25.6;

    formData.append(
      'location[type]',
      'Point'
    );

    formData.append(
      'location[coordinates][]',
      String(longitude)
    );

    formData.append(
      'location[coordinates][]',
      String(latitude)
    );

    formData.append(
      'locationAccuracy',
      String(entryData.locationAccuracy || 10)
    );

    // PHOTOS

    if (entryData.photos?.length > 0) {

      entryData.photos.forEach((uri, index) => {

        formData.append('photos', {
          uri,
          type: 'image/jpeg',
          name: `photo_${index}.jpg`,
        });

      });
    }

    // AUDIO

    if (entryData.audioUri) {

      formData.append('audio', {
        uri: entryData.audioUri,
        type: 'audio/m4a',
        name: 'audio.m4a',
      });
    }

    console.log(
      'SENDING BIODIVERSITY DATA'
    );

    const response = await api.post(
      '/biodiversity',
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    );

    console.log(
      'BIODIVERSITY SUCCESS =>',
      response.data
    );

    return response.data;

  } catch (error) {

    console.log(
      'BIODIVERSITY ERROR =>',
      error.response?.data || error.message
    );

    throw error;
  }
};

// ========================================
// GET BIODIVERSITY ENTRIES
// ========================================

export const getBiodiversityEntries = async (filters) => {
  try {

    const response = await api.get(
      '/biodiversity',
      {
        params: filters,
      }
    );

    console.log(
      'BIODIVERSITY RESPONSE =>',
      response.data
    );

    return response.data?.data || [];

  } catch (error) {

    console.log(
      'GET BIODIVERSITY ERROR =>',
      error.response?.data || error.message
    );

    return [];
  }
};

// ========================================
// GET SINGLE BIODIVERSITY ENTRY
// ========================================

export const getBiodiversityEntry = async (id) => {

  const response = await api.get(
    `/biodiversity/${id}`
  );

  return response.data;
};

// ========================================
// UPDATE BIODIVERSITY ENTRY
// ========================================

export const updateBiodiversityEntry = async (id, data) => {

  const response = await api.put(
    `/biodiversity/${id}`,
    data
  );

  return response.data;
};

// ========================================
// DELETE BIODIVERSITY ENTRY
// ========================================

export const deleteBiodiversityEntry = async (id) => {

  const response = await api.delete(
    `/biodiversity/${id}`
  );

  return response.data;
};

// ========================================
// DASHBOARD STATS API
// ========================================

export const getStats = async (userId) => {
  try {

    console.log(
      'FETCHING DASHBOARD STATS'
    );

    const statsResponse = await api.get(
      '/stats/overview'
    );

    const biodiversityResponse = await api.get(
      '/biodiversity'
    );

    const statsData =
      statsResponse.data?.data || {};

    const biodiversityEntries =
      biodiversityResponse.data?.data || [];

    const totalEntries =
      statsData.totalBiodiversity || 0;

    const myEntries =
      biodiversityEntries.filter(
        (item) =>
          item.observedBy?._id === userId ||
          item.observedBy === userId
      ).length;

    const approved =
      biodiversityEntries.filter(
        (item) =>
          item.validationStatus === 'Approved'
      ).length;

    const pending =
      biodiversityEntries.filter(
        (item) =>
          item.validationStatus === 'Pending'
      ).length;

    return {
      totalEntries,
      myEntries,
      approved,
      pending,
    };

  } catch (error) {

    console.log(
      'STATS ERROR =>',
      error.response?.data || error.message
    );

    return {
      totalEntries: 0,
      myEntries: 0,
      approved: 0,
      pending: 0,
    };
  }
};

// ========================================
// TRADITIONAL KNOWLEDGE APIs
// ========================================

export const createTraditionalKnowledge = async (data) => {

  const response = await api.post(
    '/traditional-knowledge',
    data
  );

  return response.data;
};

export const getTraditionalKnowledge = async (filters) => {

  const response = await api.get(
    '/traditional-knowledge',
    {
      params: filters,
    }
  );

  return response.data;
};

// ========================================
// AGRO-BIODIVERSITY APIs
// ========================================

export const createAgroBiodiversity = async (data) => {

  const response = await api.post(
    '/agro-biodiversity',
    data
  );

  return response.data;
};

export const getAgroBiodiversity = async (filters) => {

  const response = await api.get(
    '/agro-biodiversity',
    {
      params: filters,
    }
  );

  return response.data;
};

// ========================================
// VALIDATION APIs
// ========================================

export const getPendingValidations = async () => {

  const response = await api.get(
    '/validation/pending'
  );

  return response.data;
};

export const validateEntry = async (
  entryId,
  status,
  comments
) => {

  const response = await api.post(
    `/validation/${entryId}`,
    {
      status,
      comments,
    }
  );

  return response.data;
};

// ========================================
// OFFLINE SYNC API
// ========================================

export const syncOfflineEntries = async (entries) => {

  const response = await api.post(
    '/sync/entries',
    {
      entries,
    }
  );

  return response.data;
};

// ========================================
// ONBOARDING API
// ========================================

export const getOnboarding = async (language = 'en') => {
  try {

    const response = await api.get(
      '/onboarding',
      {
        params: {
          language,
        },
      }
    );

    console.log(
      'ONBOARDING RESPONSE =>',
      response.data
    );

    return response.data?.data || [];

  } catch (error) {

    console.log(
      'ONBOARDING ERROR =>',
      error.response?.data || error.message
    );

    return (
      mockOnboarding?.[language] ||
      mockOnboarding?.en ||
      []
    );
  }
};

// ========================================
// TRANSLATIONS API
// ========================================

export const getTranslations = async (language = 'en') => {
  try {

    const response = await api.get(
      '/translations',
      {
        params: {
          language,
        },
      }
    );

    console.log(
      'TRANSLATIONS RESPONSE =>',
      response.data
    );

    const data = response.data?.data;

    if (
      data &&
      typeof data === 'object' &&
      !Array.isArray(data)
    ) {
      return data;
    }

    console.log(
      'INVALID TRANSLATIONS, USING MOCK'
    );

    return (
      mockTranslations?.[language] ||
      mockTranslations?.en ||
      {}
    );

  } catch (error) {

    console.log(
      'TRANSLATIONS ERROR =>',
      error.response?.data || error.message
    );

    return (
      mockTranslations?.[language] ||
      mockTranslations?.en ||
      {}
    );
  }
};

// ========================================
// EXPORT AXIOS INSTANCE
// ========================================

export default api;
