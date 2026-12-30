import { useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import type { components } from '../types/api';
import { documentsQueryKey } from './useGetDocuments';

const DOCUMENTS_ENDPOINT = `${import.meta.env.VITE_API_URL}/documents`;

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export type UploadErrorResponse = components['schemas']['ValidationError'];
type UploadDocumentsResponse = components['schemas']['UploadDocumentsResponse'];

export function useUploadDocuments() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (files: File[]) => {
      const formData = new FormData();

      for (const file of files) {
        formData.append('files', file);
      }

      const [response] = await Promise.all([
        axios.post<UploadDocumentsResponse>(DOCUMENTS_ENDPOINT, formData),
        sleep(500),
      ]);

      return response.data;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: documentsQueryKey });
    },
  });
}
