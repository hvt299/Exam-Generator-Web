import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = { title: 'Trộn đề từ Word' };

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
