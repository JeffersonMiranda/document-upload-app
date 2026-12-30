import { createContext } from 'react';
import type { components } from '../types/api';
import type { ProcessingDocument } from './processingDocumentsShared';

type QueuedDocument = components['schemas']['QueuedDocument'];

export type ProcessingDocumentsContextValue = {
  processingDocuments: ProcessingDocument[];
  now: number;
  addProcessingDocuments: (queuedDocuments: QueuedDocument[]) => void;
  removeProcessingDocuments: (documentIds: string[]) => void;
};

export const ProcessingDocumentsContext =
  createContext<ProcessingDocumentsContextValue | null>(null);
