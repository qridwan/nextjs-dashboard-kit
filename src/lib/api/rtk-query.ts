/**
 * RTK Query Setup
 * Integration of Axios with RTK Query
 */

import type { BaseQueryFn } from '@reduxjs/toolkit/query';
import { createApi } from '@reduxjs/toolkit/query/react';
import type { AxiosError, AxiosRequestConfig } from 'axios';

import axiosInstance from './axios-instance';
import type { ApiResponse } from './types';

/**
 * Axios-based base query for RTK Query
 */
const axiosBaseQuery =
  (
    { baseUrl }: { baseUrl: string } = { baseUrl: '' }
  ): BaseQueryFn<
    {
      url: string;
      method?: AxiosRequestConfig['method'];
      data?: AxiosRequestConfig['data'];
      params?: AxiosRequestConfig['params'];
      headers?: AxiosRequestConfig['headers'];
    },
    unknown,
    unknown
  > =>
  async ({ url, method = 'GET', data, params, headers }) => {
    try {
      const result = await axiosInstance({
        url: baseUrl + url,
        method,
        data,
        params,
        headers,
      });

      return { data: result.data };
    } catch (axiosError) {
      const err = axiosError as AxiosError<ApiResponse>;

      return {
        error: {
          status: err.response?.status,
          data: err.response?.data || err.message,
        },
      };
    }
  };

/**
 * Create API with RTK Query
 */
export const api = createApi({
  reducerPath: 'api',
  baseQuery: axiosBaseQuery(),
  tagTypes: ['User', 'Content', 'Auth'],
  endpoints: builder => ({
    // Users endpoints
    getUsers: builder.query<
      ApiResponse<{
        data: Array<{
          id: string;
          email: string;
          name: string;
          role: string;
        }>;
        pagination: {
          page: number;
          pageSize: number;
          totalPages: number;
          totalItems: number;
        };
      }>,
      { page?: number; pageSize?: number }
    >({
      query: ({ page = 1, pageSize = 10 }) => ({
        url: '/users',
        method: 'GET',
        params: { page, pageSize },
      }),
      providesTags: ['User'],
    }),

    getUser: builder.query<
      ApiResponse<{
        id: string;
        email: string;
        name: string;
        role: string;
      }>,
      string
    >({
      query: id => ({
        url: `/users/${id}`,
        method: 'GET',
      }),
      providesTags: (_result, _error, id) => [{ type: 'User', id }],
    }),

    // Content endpoints
    getContent: builder.query<
      ApiResponse<{
        data: Array<{
          id: string;
          title: string;
          description: string;
          status: string;
        }>;
        pagination: {
          page: number;
          pageSize: number;
          totalPages: number;
          totalItems: number;
        };
      }>,
      { page?: number; pageSize?: number }
    >({
      query: ({ page = 1, pageSize = 10 }) => ({
        url: '/content',
        method: 'GET',
        params: { page, pageSize },
      }),
      providesTags: ['Content'],
    }),

    getContentById: builder.query<
      ApiResponse<{
        id: string;
        title: string;
        description: string;
        content: string;
        status: string;
      }>,
      string
    >({
      query: id => ({
        url: `/content/${id}`,
        method: 'GET',
      }),
      providesTags: (_result, _error, id) => [{ type: 'Content', id }],
    }),

    createContent: builder.mutation<
      ApiResponse<{
        id: string;
        title: string;
        description: string;
      }>,
      {
        title: string;
        description: string;
        content: string;
        status: string;
      }
    >({
      query: contentData => ({
        url: '/content',
        method: 'POST',
        data: contentData,
      }),
      invalidatesTags: ['Content'],
    }),
  }),
});

// Export hooks for usage in components
export const {
  useGetUsersQuery,
  useGetUserQuery,
  useGetContentQuery,
  useGetContentByIdQuery,
  useCreateContentMutation,
} = api;
