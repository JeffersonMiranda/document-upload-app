import { useEffect, useMemo } from 'react';
import { useGetDocuments } from '../hooks/useGetDocuments';
import { isProcessingDocumentTimedOut } from '../hooks/processingDocumentsShared';
import { useProcessingDocuments } from '../hooks/useProcessingDocuments';
import {
  UploadedDocumentFile,
  type DocumentStatus,
} from './UploadedDocumentFile';

export function DocumentList() {
  const { data, refetch } = useGetDocuments();
  const { processingDocuments, now, removeProcessingDocuments } =
    useProcessingDocuments();

  const persistedDocuments = data ?? [];
  const persistedDocumentIds = useMemo(
    () => new Set((data ?? []).map((document) => document.id)),
    [data]
  );

  useEffect(() => {
    const confirmedDocumentIds = processingDocuments
      .filter((processingDocument) =>
        persistedDocumentIds.has(processingDocument.documentId)
      )
      .map((processingDocument) => processingDocument.documentId);

    removeProcessingDocuments(confirmedDocumentIds);
  }, [persistedDocumentIds, processingDocuments, removeProcessingDocuments]);

  const visibleProcessingDocuments = processingDocuments.filter(
    (processingDocument) =>
      !persistedDocumentIds.has(processingDocument.documentId)
  );

  const hasTimedOutProcessingDocument = visibleProcessingDocuments.some(
    (processingDocument) =>
      isProcessingDocumentTimedOut(processingDocument, now)
  );

  return (
    <section className="my-10" aria-label="Uploaded documents">
      {hasTimedOutProcessingDocument ? (
        <div className="mb-4 flex flex-col items-center gap-2 sm:flex-row sm:justify-end">
          <p className="text-center text-sm text-slate-600 sm:flex-1 sm:text-left">
            Some documents could not be confirmed yet. Refresh the list to check
            for updates.
          </p>
          <button
            type="button"
            onClick={() => {
              void refetch();
            }}
            className="cursor-pointer rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-600"
          >
            Refresh documents
          </button>
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {visibleProcessingDocuments.map((processingDocument) => {
          const confirmationTimedOut = isProcessingDocumentTimedOut(
            processingDocument,
            now
          );

          return (
            <UploadedDocumentFile
              key={processingDocument.documentId}
              documentId={processingDocument.documentId}
              filename={processingDocument.filename}
              filesize={processingDocument.sizeInBytes}
              format={processingDocument.format}
              status={processingDocument.status}
              thumbnailLink=""
              fileUrl=""
              isUnconfirmed
              confirmationTimedOut={confirmationTimedOut}
            />
          );
        })}

        {persistedDocuments.map((document) => {
          return (
            <UploadedDocumentFile
              key={document.id}
              documentId={document.id}
              filename={document.filename}
              filesize={document.sizeInBytes}
              format={document.format}
              status={document.status as DocumentStatus}
              thumbnailLink={document.thumbnailUrl ?? ''}
              fileUrl={document.fileUrl}
            />
          );
        })}
      </div>
    </section>
  );
}
