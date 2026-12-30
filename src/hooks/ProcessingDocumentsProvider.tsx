import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { components } from '../types/api';
import { ProcessingDocumentsContext } from './processingDocumentsContext';
import {
  mapQueuedDocument,
  type ProcessingDocument,
} from './processingDocumentsShared';

type QueuedDocument = components['schemas']['QueuedDocument'];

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
