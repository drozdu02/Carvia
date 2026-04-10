'use client'

import { ReactNode } from "react";
import { Provider } from "jotai";


interface ProviderProps {
  children: ReactNode;
}

export const Providers = ({children}: ProviderProps) => {
  return <Provider>
    {children}
  </Provider>
}