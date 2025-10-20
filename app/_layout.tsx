
import { Slot, Stack } from "expo-router";
import React from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";


const queryClient = new QueryClient();
export default function RootLayout() {
  // Layout gốc để quản lý các màn hình modal trong tương lai
  // return
  return (
    <QueryClientProvider client={queryClient}>
      <Slot />
    </QueryClientProvider>
  );
}
