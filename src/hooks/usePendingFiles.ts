import axios from 'axios';
import { useLayoutEffect, useRef, useState } from 'react';
import { toast } from 'sonner';
import { inspectUploadFile } from '../lib/helpers';
import type { DocumentFormat } from '../components/UploadedDocumentFile';
import { useProcessingDocuments } from './useProcessingDocuments';
import {
  useUploadDocuments,
  type UploadErrorResponse,
} from './useUploadDocuments';

export type PendingFile = {
  id: string;
  file: File;
  format: DocumentFormat | null;
  formatLabel: string;
  errorMessage: string | null;
};

function isUploadablePendingFile(
  pendingFile: PendingFile
): pendingFile is PendingFile & {
  format: DocumentFormat;
  errorMessage: null;
} {
  return pendingFile.errorMessage === null && pendingFile.format !== null;
}

export function usePendingFiles() {
  const [filesToUpload, setFilesToUpload] = useState<PendingFile[]>([]);
  const uploadAreaRef = useRef<HTMLDivElement>(null);
  const closeButtonRefs = useRef(new Map<string, HTMLButtonElement>());
  const rowRefs = useRef(new Map<string, HTMLLIElement>());
  const pendingFocusTargetRef = useRef<string | 'upload-area' | null>(null);

  const { addProcessingDocuments } = useProcessingDocuments();
  const { mutateAsync, isPending } = useUploadDocuments();

  const invalidFileCount = filesToUpload.filter(
    (pendingFile) => pendingFile.errorMessage !== null
  ).length;
  const hasUploadableFiles = filesToUpload.some(isUploadablePendingFile);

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

  function setRowRef(pendingFileId: string, element: HTMLLIElement | null) {
    if (element) {
      rowRefs.current.set(pendingFileId, element);
      return;
    }

    rowRefs.current.delete(pendingFileId);
  }

  function addPendingFiles(newFiles: File[]) {
    if (newFiles.length === 0) {
      return;
    }

    const nextPendingFiles = newFiles.map((file) => {
      const inspection = inspectUploadFile(file);

      return {
        id: crypto.randomUUID(),
        file,
        format: inspection.format,
        formatLabel: inspection.formatLabel,
        errorMessage: inspection.errorMessage,
      };
    });

    setFilesToUpload((existingFiles) => [
      ...existingFiles,
      ...nextPendingFiles,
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

    const uploadBatch = filesToUpload.filter(isUploadablePendingFile);

    if (uploadBatch.length === 0) {
      const firstInvalidFile = filesToUpload.find(
        (pendingFile) => pendingFile.errorMessage !== null
      );

      if (firstInvalidFile) {
        rowRefs.current.get(firstInvalidFile.id)?.focus();
      }

      return;
    }

    const uploadedPendingIds = new Set(
      uploadBatch.map((pendingFile) => pendingFile.id)
    );

    try {
      const uploadResponse = await mutateAsync(
        uploadBatch.map((pendingFile) => pendingFile.file)
      );

      addProcessingDocuments(uploadResponse.documents);

      toast.success('File(s) uploaded successfully!');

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
    invalidFileCount,
    hasUploadableFiles,
    setCloseButtonRef,
    setRowRef,
    addPendingFiles,
    removePendingFile,
    uploadButtonOnClick,
  };
}
