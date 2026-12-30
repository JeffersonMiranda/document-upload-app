import { useEffect, useRef } from 'react';
import { usePendingFiles } from '../hooks/usePendingFiles';
import { UploadArea } from './UploadArea';
import { UploadButton } from './UploadButton';
import { SelectedFileUpload } from './SelectedFileUpload';

export function FileUploadSection() {
  const {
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
  } = usePendingFiles();

  const liveRegionRef = useRef<HTMLParagraphElement>(null);
  const previousInvalidCountRef = useRef(0);

  useEffect(() => {
    const previousInvalidCount = previousInvalidCountRef.current;

    if (
      invalidFileCount > 0 &&
      invalidFileCount !== previousInvalidCount &&
      liveRegionRef.current
    ) {
      liveRegionRef.current.textContent =
        invalidFileCount === 1
          ? '1 file needs attention.'
          : `${invalidFileCount} files need attention.`;
    }

    previousInvalidCountRef.current = invalidFileCount;
  }, [invalidFileCount]);

  const uploadDisabled =
    isPending || !hasUploadableFiles || invalidFileCount > 0;

  return (
    <>
      <UploadArea
        ref={uploadAreaRef}
        className="mt-10 w-full"
        onSelectHandler={addPendingFiles}
      />

      <p ref={liveRegionRef} className="sr-only" aria-live="polite" />

      {filesToUpload.length > 0 && (
        <>
          <section
            className="mt-10 rounded-sm border border-slate-200/80 bg-[var(--surface)] p-3 text-left"
            aria-labelledby="selected-files-heading"
          >
            <h2
              id="selected-files-heading"
              className="mb-4 text-left text-base font-semibold text-[var(--surface-text)] text-pretty"
            >
              Selected files ({filesToUpload.length})
              {invalidFileCount > 0 ? (
                <span className="font-normal text-[var(--surface-muted)]">
                  {' '}
                  ·{' '}
                  {invalidFileCount === 1
                    ? '1 needs attention'
                    : `${invalidFileCount} need attention`}
                </span>
              ) : null}
            </h2>

            <ul className="flex flex-col gap-1">
              {filesToUpload.map((pendingFile) => {
                return (
                  <SelectedFileUpload
                    key={pendingFile.id}
                    formatLabel={pendingFile.formatLabel}
                    filename={pendingFile.file.name}
                    filesize={pendingFile.file.size}
                    errorMessage={pendingFile.errorMessage}
                    rowRef={(element) => {
                      setRowRef(pendingFile.id, element);
                    }}
                    closeButtonRef={(element) => {
                      setCloseButtonRef(pendingFile.id, element);
                    }}
                    onRemove={() => {
                      removePendingFile(pendingFile.id);
                    }}
                  />
                );
              })}
            </ul>
          </section>

          <div className="mt-5 flex flex-col items-center gap-2">
            <UploadButton
              isLoading={isPending}
              disabled={uploadDisabled}
              onClick={uploadButtonOnClick}
            />
            {invalidFileCount > 0 ? (
              <p className="text-sm text-[var(--surface-muted)]">
                Remove invalid files to upload.
              </p>
            ) : null}
          </div>
        </>
      )}
    </>
  );
}