import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { API_URL } from "@/helpers/variebles";
import { logout } from "./authSlice";

const rawBaseQuery = fetchBaseQuery({
  baseUrl: API_URL,
  prepareHeaders: (headers, { getState }) => {
    const token = getState().auth.token;
    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }
    return headers;
  },
});

// Токен протух або недійсний: виходимо, адмінка сама поверне на сторінку входу
const baseQuery = async (args, store, extra) => {
  const result = await rawBaseQuery(args, store, extra);
  if (result.error?.status === 401 && store.getState().auth.token) {
    store.dispatch(logout());
  }
  return result;
};

export const api = createApi({
  reducerPath: "api",
  baseQuery,
  tagTypes: ["Menu", "Categories"],
  endpoints: (builder) => ({
    login: builder.mutation({
      query: (credentials) => {
        const formBody = new URLSearchParams(credentials).toString();
        return {
          url: "v1/auth/login",
          method: "POST",
          body: formBody,
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
        };
      },
    }),
    getMenu: builder.query({
      query: () => `v1/menu-items/?limit=1000`,
      providesTags: ["Menu"],
    }),
    createMenuItem: builder.mutation({
      query: (newMenuItem) => ({
        url: "v1/menu-items/",
        method: "POST",
        body: newMenuItem,
      }),
      invalidatesTags: ["Menu"],
    }),
    editMenuItem: builder.mutation({
      query: ({ id, updatedMenuItem }) => ({
        url: `v1/menu-items/${id}`,
        method: "PUT",
        body: updatedMenuItem,
      }),
      // Зміну видно одразу, якщо сервер відмовив, повертаємо як було
      async onQueryStarted(
        { id, updatedMenuItem },
        { dispatch, queryFulfilled },
      ) {
        const patch = dispatch(
          api.util.updateQueryData("getMenu", undefined, (draft) => {
            const item = draft.find((el) => el.id === id);
            if (item) Object.assign(item, updatedMenuItem);
          }),
        );
        queryFulfilled.catch(patch.undo);
      },
      invalidatesTags: ["Menu"],
    }),
    deleteMenuItem: builder.mutation({
      query: (id) => ({
        url: `v1/menu-items/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Menu"],
    }),
    //categories
    getCategories: builder.query({
      query: () => "v1/categories/",
      providesTags: ["Categories"],
    }),
    createCategorieItem: builder.mutation({
      query: (newCategorieItem) => ({
        url: "v1/categories/",
        method: "POST",
        body: newCategorieItem,
      }),
      invalidatesTags: ["Categories"],
    }),
    editCategorieItem: builder.mutation({
      query: ({ id, updatedCategorieItem }) => ({
        url: `v1/categories/${id}`,
        method: "PUT",
        body: updatedCategorieItem,
      }),
      // Зміну видно одразу, якщо сервер відмовив, повертаємо як було
      async onQueryStarted(
        { id, updatedCategorieItem },
        { dispatch, queryFulfilled },
      ) {
        const patch = dispatch(
          api.util.updateQueryData("getCategories", undefined, (draft) => {
            const item = draft.find((el) => el.id === id);
            if (item) Object.assign(item, updatedCategorieItem);
          }),
        );
        queryFulfilled.catch(patch.undo);
      },
      invalidatesTags: ["Categories"],
    }),
    deleteCategorieItem: builder.mutation({
      query: (id) => ({
        url: `v1/categories/${id}`,
        method: "DELETE",
      }),
      // разом з категорією бекенд видаляє і її страви
      invalidatesTags: ["Categories", "Menu"],
    }),
  }),
});

export const {
  useLoginMutation,
  useGetMenuQuery,
  useCreateMenuItemMutation,
  useEditMenuItemMutation,
  useDeleteMenuItemMutation,
  useGetCategoriesQuery,
  useCreateCategorieItemMutation,
  useEditCategorieItemMutation,
  useDeleteCategorieItemMutation,
} = api;
