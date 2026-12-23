import { useMutation } from '@tanstack/react-query';
import axios from 'axios';
import type { components } from '../types/api';

const DOCUMENTS_ENDPOINT = `${import.meta.env.VITE_API_URL}/documents/`;

export type Document = components['schemas']['Document'];

export function useDeleteDocuments() {
  return useMutation({
    mutationFn: async (documentId: Document['id']) => {
      return axios.delete<void>(`${DOCUMENTS_ENDPOINT}${documentId}`);
    },
  });
}
