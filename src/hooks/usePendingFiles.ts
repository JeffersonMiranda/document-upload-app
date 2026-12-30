import axios from 'axios';
import { useQueryClient } from '@tanstack/react-query';
import { useLayoutEffect, useRef, useState } from 'react';
import { toast } from 'sonner';
import { documentsQueryKey } from './useGetDocuments';
import {
  useUploadDocuments,
  type UploadErrorResponse,
} from './useUploadDocuments';

export type PendingFile = {
  id: string;
  file: File;
};

export function usePendingFiles() {
  const [filesToUpload, setFilesToUpload] = useState<PendingFile[]>([]);
  const uploadAreaRef = useRef<HTMLDivElement>(null);
  const closeButtonRefs = useRef(new Map<string, HTMLButtonElement>());
  const pendingFocusTargetRef = useRef<string | 'upload-area' | null>(null);

  const queryClient = useQueryClient();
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

  function addPendingFiles(newFiles: File[]) {
    setFilesToUpload((existingFiles) => [
      ...existingFiles,
      ...newFiles.map((file) => ({
        id: crypto.randomUUID(),
        file,
      })),
    ]);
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
    if (isPending) {
      return;
    }

    const uploadBatch = filesToUpload;
    const uploadedPendingIds = new Set(
      uploadBatch.map((pendingFile) => pendingFile.id)
    );

    try {
      await mutateAsync(uploadBatch.map((pendingFile) => pendingFile.file));

      toast.success('File(s) uploaded successfully!');

      void queryClient.refetchQueries({ queryKey: documentsQueryKey });

      setFilesToUpload((currentFiles) =>
        currentFiles.filter(
          (pendingFile) => !uploadedPendingIds.has(pendingFile.id)
        )
      );
    } catch (error) {
      console.error(error);

      if (axios.isAxiosError<UploadErrorResponse>(error)) {
        toast.error(error.message);

        return;
      }

      toast.error('Unexpected error whilel uploading files.');
    }
  }

  return {
    filesToUpload,
    uploadAreaRef,
    isPending,
    setCloseButtonRef,
    addPendingFiles,
    removePendingFile,
    uploadButtonOnClick,
  };
}
