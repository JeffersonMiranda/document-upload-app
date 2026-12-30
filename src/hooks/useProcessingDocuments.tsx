import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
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

type ProcessingDocumentsContextValue = {
  processingDocuments: ProcessingDocument[];
  now: number;
  addProcessingDocuments: (queuedDocuments: QueuedDocument[]) => void;
  removeProcessingDocuments: (documentIds: string[]) => void;
};

const ProcessingDocumentsContext =
  createContext<ProcessingDocumentsContextValue | null>(null);

function mapQueuedDocument(queuedDocument: QueuedDocument): ProcessingDocument {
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

export function ProcessingDocumentsProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [processingDocuments, setProcessingDocuments] = useState<
    ProcessingDocument[]
  >([]);
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const tickInterval = window.setInterval(() => {
      setNow(Date.now());
    }, 1_000);

    return () => {
      window.clearInterval(tickInterval);
    };
  }, []);

  const addProcessingDocuments = useCallback(
    (queuedDocuments: QueuedDocument[]) => {
      if (queuedDocuments.length === 0) {
        return;
      }

      const nextProcessingDocuments = queuedDocuments.map(mapQueuedDocument);

      setProcessingDocuments((currentProcessingDocuments) => {
        const existingDocumentIds = new Set(
          currentProcessingDocuments.map(
            (processingDocument) => processingDocument.documentId
          )
        );

        const uniqueNewDocuments = nextProcessingDocuments.filter(
          (processingDocument) =>
            !existingDocumentIds.has(processingDocument.documentId)
        );

        return [...currentProcessingDocuments, ...uniqueNewDocuments];
      });
    },
    []
  );

  const removeProcessingDocuments = useCallback((documentIds: string[]) => {
    if (documentIds.length === 0) {
      return;
    }

    const documentIdsToRemove = new Set(documentIds);

    setProcessingDocuments((currentProcessingDocuments) =>
      currentProcessingDocuments.filter(
        (processingDocument) =>
          !documentIdsToRemove.has(processingDocument.documentId)
      )
    );
  }, []);

  const value = useMemo(
    () => ({
      processingDocuments,
      now,
      addProcessingDocuments,
      removeProcessingDocuments,
    }),
    [
      processingDocuments,
      now,
      addProcessingDocuments,
      removeProcessingDocuments,
    ]
  );

  return (
    <ProcessingDocumentsContext.Provider value={value}>
      {children}
    </ProcessingDocumentsContext.Provider>
  );
}

export function useProcessingDocuments() {
  const context = useContext(ProcessingDocumentsContext);

  if (!context) {
    throw new Error(
      'useProcessingDocuments must be used within ProcessingDocumentsProvider'
    );
  }

  return context;
}
