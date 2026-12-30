import { useGetDocuments } from '../hooks/useGetDocuments';
import {
  UploadedDocumentFile,
  type DocumentStatus,
} from './UploadedDocumentFile';

export function DocumentList() {
  const { data, refetch: refechDocuments } = useGetDocuments();

  return (
    <div className="my-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {data?.map((document) => {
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
            onDeleteFileSuccessfully={refechDocuments}
          />
        );
      })}
    </div>
  );
}
