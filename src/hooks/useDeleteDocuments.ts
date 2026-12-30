import { useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import type { components } from '../types/api';
import { documentsQueryKey } from './useGetDocuments';

const DOCUMENTS_ENDPOINT = `${import.meta.env.VITE_API_URL}/documents/`;

export type Document = components['schemas']['Document'];

export function useDeleteDocuments() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (documentId: Document['id']) => {
      return axios.delete<void>(`${DOCUMENTS_ENDPOINT}${documentId}`);
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: documentsQueryKey });
    },
  });
}
