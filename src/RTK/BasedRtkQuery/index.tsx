import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
// import { useSelector } from 'react-redux'
import { BASE_URL } from '../../components/Url';

// const BearerToken = 'useSelector(state => state?.getUsers?.users)';
// console.log("BearerToken", BearerToken);

const BasedQueryWithSessionToken = async (
  arg: any,
  api: any,
  extraOperations: any,
) => {
  const basedQuery = fetchBaseQuery({
    baseUrl: BASE_URL,
    prepareHeaders: (headers, { getState }) => {
      // console.log("getState====",getState()?.users?.user?.token);
      // @ts-ignore
      const token = getState()?.users?.user?.token; // redux se token uthaya
      if (token) {
        headers.set('Authorization', `Bearer ${token}`);
      }
      // Don't force Content-Type so FormData can set its own
      return headers;
    },
  });
  const result = await basedQuery(arg, api, extraOperations);
  return result;
};

export const RTKA_APIS = createApi({
  reducerPath: 'RTKA_APIS',
  baseQuery: BasedQueryWithSessionToken,
  tagTypes: [
    'get_task_today',
    'addTaskToday',
    'add_leaves_Tags',
    'complaints',
    'attendance',
    'add_inventory_Tags',
    'add_products_Tags',
    'add_feedBacks_Tags',
    'add_profile_Tags',
    'get_sales_target'
  ],
  endpoints: () => ({}),
});
