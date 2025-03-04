import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { config } from "../../../config";

export const PaymentsAPI = createApi({
  reducerPath: "paymentsAPI",
  baseQuery: fetchBaseQuery({
    baseUrl: config.baseUrl.BaseUrl,
    credentials: "include",
    prepareHeaders: (headers) => {
      // ✅ Fix variable name (header → headers)
      const token = localStorage.getItem("authToken");

      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }

      return headers;
    },
  }),
  tagTypes: ["PaymentSData"], 

  endpoints: (builder) => ({

    getTaxedPayment : builder.mutation({
        query: (payload) => ({
            url:"patients/tax-calculation/",
            method: "POST",
            body:payload.appointmentData
        }) 
    }),

    getCheckOut: builder.mutation({
       query: (payload) => ({
        url: "payment/create-checkout-session/",
        method:"POST",
        body:payload
       })
    })
  }),
});

export const {useGetTaxedPaymentMutation, useGetCheckOutMutation} = PaymentsAPI