import { keepPreviousData, useQuery } from '@tanstack/react-query';
import axios from 'axios';
import type { components } from '../types/api';
import {
  DOCUMENT_POLL_INTERVAL_MS,
  shouldPollForProcessingDocuments,
} from './processingDocumentsShared';
import { useProcessingDocuments } from './useProcessingDocuments';

const DOCUMENTS_ENDPOINT = `${import.meta.env.VITE_API_URL}/documents`;

type ListDocumentsResponse = components['schemas']['ListDocumentsResponse'];
type Document = components['schemas']['Document'];

export const documentsQueryKey = ['useGetDocuments'] as const;

export function useGetDocuments() {
  const { processingDocuments, now } = useProcessingDocuments();

  return useQuery({
    queryKey: documentsQueryKey,
    queryFn: async () => {
      const { data } =
        await axios.get<ListDocumentsResponse>(DOCUMENTS_ENDPOINT);

      return data.documents;
    },
    placeholderData: keepPreviousData,
    refetchInterval: (query) => {
      const persistedDocuments = query.state.data ?? [];
      const persistedDocumentIds = new Set(
        persistedDocuments.map((document: Document) => document.id)
      );

      if (
        !shouldPollForProcessingDocuments(
          processingDocuments,
          persistedDocumentIds,
          now
        )
      ) {
        return false;
      }

      return DOCUMENT_POLL_INTERVAL_MS;
    },
  });
}
