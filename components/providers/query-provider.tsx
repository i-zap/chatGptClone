"use client"

import {QueryClient, QueryClientProvider} from '@tanstack/react-query'
import React from 'react'

const queryClient = new QueryClient()

export function QueryProvider({children}: {children: React.ReactNode}){
    const [client] = React.useState(() => new QueryClient({
        defaultOptions: {
            queries: {
                staleTime: 30*1000,
            }
        }
    }));

    return (
        <QueryClientProvider client={client}>
            {children}
        </QueryClientProvider>
    )
}
