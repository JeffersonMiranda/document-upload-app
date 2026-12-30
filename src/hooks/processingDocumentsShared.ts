import type { components } from '../types/api';
import type {
  DocumentFormat,
  DocumentStatus,
} from '../components/UploadedDocumentFile';

export const CONFIRMATION_TIMEOUT_MS = 60_000;
export const DOCUMENT_POLL_INTERVAL_MS = 3_000;

type QueuedDocument = components['schemas']['QueuedDocument'];

export type ProcessingDocument = {
  documentId: string;
  filename: string;
  format: DocumentFormat;
  sizeInBytes: number;
  status: DocumentStatus;
  queuedAt: number;
};

export function mapQueuedDocument(
  queuedDocument: QueuedDocument
): ProcessingDocument {
  return {
    documentId: queuedDocument.documentId,
    filename: queuedDocument.filename,
    format: queuedDocument.format,
    sizeInBytes: queuedDocument.sizeInBytes,
    status: queuedDocument.status,
    queuedAt: Date.now(),
  };
}

export function isProcessingDocumentTimedOut(
  processingDocument: ProcessingDocument,
  now: number
) {
  return now - processingDocument.queuedAt >= CONFIRMATION_TIMEOUT_MS;
}

export function shouldPollForProcessingDocuments(
  processingDocuments: ProcessingDocument[],
  persistedDocumentIds: Set<string>,
  now: number
) {
  return processingDocuments.some((processingDocument) => {
    if (persistedDocumentIds.has(processingDocument.documentId)) {
      return false;
    }

    return !isProcessingDocumentTimedOut(processingDocument, now);
  });
}
