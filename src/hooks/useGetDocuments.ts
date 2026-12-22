import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import type { components } from '../types/api';

const DOCUMENTS_ENDPOINT = `${import.meta.env.VITE_API_URL}/documents`;

export type DocumentItem = components['schemas']['Document'];

type ListDocumentsResponse = components['schemas']['ListDocumentsResponse'];

export function useGetDocuments() {
  return useQuery({
    queryKey: ['useGetDocuments'],
    queryFn: async () => {
      const { data } =
        await axios.get<ListDocumentsResponse>(DOCUMENTS_ENDPOINT);

      return data.documents;
    },
  });
}
