import { IUserAuthApiResponse, IUserAuthRequestParams } from '@type/authTypes';
import { baseApi } from './base/baseApi';

const authApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    login: build.mutation<IUserAuthApiResponse, IUserAuthRequestParams>({
      query: (body) => ({
        // Переопределяем базовый url указывая его полностью
        url: `/auth/login`,
        method: 'POST',
        body,
      }),
    }),
  }),
});

export const { useLoginMutation } = authApi;
