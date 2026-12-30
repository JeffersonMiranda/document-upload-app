import axios from 'axios';
import { useLayoutEffect, useRef, useState } from 'react';
import {
  useUploadDocuments,
  type UploadErrorResponse,
} from './hooks/useUploadDocuments';
import { UploadArea } from './components/UploadArea';
import { UploadButton } from './components/UploadButton';
import { formatMapper } from './helpers';
import { CloseButton } from './components/CloseButton';
import prettyBytes from 'pretty-bytes';
import { useGetDocuments } from './hooks/useGetDocuments';
import {
  UploadedDocumentFile,
  type DocumentFormat,
  type DocumentStatus,
} from './components/UploadedDocumentFile';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { toast } from 'sonner';

type PendingFile = {
  id: string;
  file: File;
};

type SelectedFileUploadProps = {
  format: DocumentFormat;
  filename: string;
  filesize: number;
  onRemove: () => void;
  closeButtonRef: (element: HTMLButtonElement | null) => void;
};

function SelectedFileUpload({
  format,
  filename,
  filesize,
  onRemove,
  closeButtonRef,
}: SelectedFileUploadProps) {
  return (
    <div className="flex justify-between">
      <div className="flex items-center gap-x-3">
        <div className="font-semibold"> {formatMapper(format)}</div>
        <div className="max-w-[125] truncate text-sm"> {filename}</div>
      </div>

      <div className="flex items-center gap-x-3">
        <div> {prettyBytes(filesize)}</div>
        <div>
          <CloseButton ref={closeButtonRef} onClick={onRemove} />
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [filesToUpload, setFilesToUpload] = useState<PendingFile[]>([]);
  const uploadAreaRef = useRef<HTMLDivElement>(null);
  const closeButtonRefs = useRef(new Map<string, HTMLButtonElement>());
  const pendingFocusTargetRef = useRef<string | 'upload-area' | null>(null);

  const { data, refetch: refechDocuments } = useGetDocuments();

  const { mutateAsync, isPending } = useUploadDocuments();

  useLayoutEffect(() => {
    const focusTarget = pendingFocusTargetRef.current;

    if (!focusTarget) {
      return;
    }

    pendingFocusTargetRef.current = null;

    if (focusTarget === 'upload-area') {
      uploadAreaRef.current?.focus();
      return;
    }

    closeButtonRefs.current.get(focusTarget)?.focus();
  }, [filesToUpload]);

  function setCloseButtonRef(
    pendingFileId: string,
    element: HTMLButtonElement | null
  ) {
    if (element) {
      closeButtonRefs.current.set(pendingFileId, element);
      return;
    }

    closeButtonRefs.current.delete(pendingFileId);
  }

  function removePendingFile(pendingFileId: string) {
    const removedIndex = filesToUpload.findIndex(
      (pendingFile) => pendingFile.id === pendingFileId
    );
    const remainingFiles = filesToUpload.filter(
      (pendingFile) => pendingFile.id !== pendingFileId
    );
    const nextFocusFile =
      remainingFiles[removedIndex] ?? remainingFiles[removedIndex - 1];

    pendingFocusTargetRef.current = nextFocusFile?.id ?? 'upload-area';
    setFilesToUpload(remainingFiles);
  }

  async function uploadButtonOnClick() {
    try {
      await mutateAsync(filesToUpload.map((pendingFile) => pendingFile.file));

      toast.success('File(s) uploaded successfully!');

      refechDocuments();

      setFilesToUpload([]);
    } catch (error) {
      console.error(error);

      if (axios.isAxiosError<UploadErrorResponse>(error)) {
        toast.error(error.message);

        return;
      }

      toast.error('Unexpected error whilel uploading files.');
    }
  }

  return (
    <div className="mx-auto flex w-full flex-1 flex-col">
      <Header />

      <main className="mx-auto flex w-full flex-1 flex-col items-center justify-between bg-gray-100 px-16">
        <div className="content-container">
          <UploadArea
            ref={uploadAreaRef}
            className="m-auto mt-10 w-80"
            onSelectHandler={(newFiles) => {
              setFilesToUpload((existingFiles) => [
                ...existingFiles,
                ...newFiles.map((file) => ({
                  id: crypto.randomUUID(),
                  file,
                })),
              ]);
            }}
          />

          {filesToUpload.length > 0 && (
            <>
              <div className="mt-10 rounded-sm bg-white p-2">
                <div className="mb-5 font-semibold">
                  Selected files ({filesToUpload.length})
                </div>

                {filesToUpload.map((pendingFile) => {
                  return (
                    <SelectedFileUpload
                      key={pendingFile.id}
                      format={pendingFile.file.type as DocumentFormat}
                      filename={pendingFile.file.name}
                      filesize={pendingFile.file.size}
                      closeButtonRef={(element) => {
                        setCloseButtonRef(pendingFile.id, element);
                      }}
                      onRemove={() => {
                        removePendingFile(pendingFile.id);
                      }}
                    />
                  );
                })}
              </div>

              <div className="mt-5 flex justify-center">
                <UploadButton
                  isLoading={isPending}
                  disabled={filesToUpload.length === 0}
                  onClick={uploadButtonOnClick}
                />
              </div>
            </>
          )}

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
                  onDeleteFileSuccessfully={refechDocuments}
                />
              );
            })}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
