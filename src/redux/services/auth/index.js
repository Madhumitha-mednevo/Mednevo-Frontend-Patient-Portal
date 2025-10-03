import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { config } from '../../../config';
import { setAuth, setUserData } from '../../slices/auth';
import { LocalStorageKeys } from '../../../utils/common/constant';



if (!config.baseUrl) {
  console.error('API Base URL is missing. Check your .env file.');
}

export const AuthAPI = createApi({
  reducerPath: "authAPI",
  baseQuery: fetchBaseQuery({
    baseUrl: config?.baseUrl.BaseUrl, 
    prepareHeaders: (headers) => {
      const token = localStorage.getItem("authToken");
      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ['Auth'],

  endpoints: (builder) => ({

    //login mutation
    login: builder.mutation({
      query: (payload) => ({
        url: "api/auth/login/",
        method: "POST",
        body: { identifier: payload.email, password: payload.password },
      }),
      async onQueryStarted(arg, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;

          // Extract relevant data from the response
          const { access_token, refresh, roles, user_id, redirect_url } = data ?? {};

          if (access_token) {
            // Store tokens in localStorage
            localStorage.setItem('authToken', access_token);
            localStorage.setItem('refreshToken', refresh);
            localStorage.setItem('userId', user_id)
            localStorage.setItem('role', roles)
          }

          // Dispatch to store user data or roles in the Redux store if necessary
          dispatch(setAuth({ user: { roles, user_id } }));
          // dispatch(setUserData({ userData: data.userData }));
        } catch (error) {
          console.log("Error at login auth API: ", error);
        }
      }
    }),

    //refresh API
    refresh: builder.mutation({
      query: () => ({
        url: "auth/api/verify-access-token/",
        method: "POST",
        body: { token: localStorage.getItem(LocalStorageKeys.authToken) },
      }),

    }),


    //resetPassword
    resetPassword: builder.mutation({
      query: (payload) => ({
        url: 'auth/forgot-password/',
        method: "POST",
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        body: payload,
      }),
    }),

    //newPaaword
    newPassword: builder.mutation({
      query: (payload) => ({
        url: "auth/reset-password/",
        method: "POST",
        credentials: "include",
        headers: {
          'Content-Type': 'application/json',
        },
        body: payload
      })
    })
    ,
    //signup patients api
    signUp: builder.mutation({
      query: (payload) => ({
        url: 'api/patients/signup/begin/',
        credentials: 'include',
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: payload,
      }),
    }),



    //auth me
    authMe: builder.query({
      query: () => ({
        url: `auth/me`,
        method: "GET",
      })
    })
  }),
});

export const {
  useLoginMutation,
  useRefreshMutation,
  useResetPasswordMutation,
  useNewPasswordMutation,
  useSignUpMutation,
  useAuthMeQuery
} = AuthAPI;
