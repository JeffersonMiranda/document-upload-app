import { usePendingFiles } from '../hooks/usePendingFiles';
import { UploadArea } from './UploadArea';
import { UploadButton } from './UploadButton';
import { SelectedFileUpload } from './SelectedFileUpload';
import type { DocumentFormat } from './UploadedDocumentFile';

export function FileUploadSection() {
  const {
    filesToUpload,
    uploadAreaRef,
    isPending,
    setCloseButtonRef,
    addPendingFiles,
    removePendingFile,
    uploadButtonOnClick,
  } = usePendingFiles();

  return (
    <>
      <UploadArea
        ref={uploadAreaRef}
        className="mt-10 w-full"
        onSelectHandler={addPendingFiles}
      />

      {filesToUpload.length > 0 && (
        <>
          <div className="mt-10 rounded-sm bg-white p-2 text-left">
            <div className="mb-5 font-semibold text-left">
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
              disabled={filesToUpload.length === 0 || isPending}
              onClick={uploadButtonOnClick}
            />
          </div>
        </>
      )}
    </>
  );
}
