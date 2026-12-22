import { useState } from 'react';
import { useUploadDocuments } from './hooks/useUploadDocuments';
import UploadIcon from './components/UploadIcon';
import { UploadArea } from './components/UploadArea';
import { UploadButton } from './components/UploadButton';
import { formatMapper, type Format } from './helpers';
import { CloseButton } from './components/CloseButton';
import prettyBytes from 'pretty-bytes';
import { GitHubIcon } from './components/GitHubIcon';
import { useGetDocuments } from './hooks/useGetDocuments';
import {
  UploadedDocumentFile,
  type DocumentStatus,
} from './components/UploadedDocumentFile';

type SelectedFileUploadProps = {
  format: Format;
  filename: string;
  filesize: number;
  onRemove: () => void;
};

function SelectedFileUpload({
  format,
  filename,
  filesize,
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
          <CloseButton />
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [filesToUpload, setFilesToUpload] = useState<File[]>([]);

  const { data, isLoading } = useGetDocuments();
  console.log('🚀 ~ App ~ data:', data);

  const { mutateAsync, isPending } = useUploadDocuments();

  console.log('🚀 ~ Home ~ filesToUpload:', filesToUpload);

  async function uploadButtonOnClick() {
    try {
      const response = await mutateAsync(filesToUpload);
      console.log('🚀 ~ uploadButtonOnClick ~ response:', response);
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <div className="mx-auto flex w-full flex-1 flex-col">
      <header className="h-32 w-full">
        <div className="mx-auto flex content-container items-center gap-x-4 pt-12">
          <UploadIcon />
          <h1 className="text-3xl">Document Uploader</h1>
        </div>
      </header>

      <main className="mx-auto flex w-full flex-1 flex-col items-center justify-between bg-gray-100 px-16">
        <div className="content-container">
          <UploadArea
            className="mt-10"
            onSelectHandler={(newFiles) => {
              setFilesToUpload((existingFiles) => [
                ...existingFiles,
                ...newFiles,
              ]);
            }}
          />

          {filesToUpload.length > 0 && (
            <>
              <div className="mt-10 rounded-sm bg-white p-2">
                <div className="mb-5 font-semibold">
                  Selected files ({filesToUpload.length})
                </div>

                {filesToUpload.map((file) => {
                  return (
                    <SelectedFileUpload
                      key={file.name}
                      format={file.type as Format}
                      filename={file.name}
                      filesize={file.size}
                      onRemove={() => {}}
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

          <div className="mt-10 grid grid-cols-3 gap-5">
            {data?.map((document) => {
              return (
                <UploadedDocumentFile
                  key={document.filename}
                  filename={document.filename}
                  filesize={document.sizeInBytes}
                  format={document.format}
                  status={document.status as DocumentStatus}
                  thumbnailLink={document.thumbnailUrl ?? ''}
                />
              );
            })}
          </div>
        </div>
      </main>

      <footer className="flex h-20 w-full bg-gray-900">
        <div className="mx-auto flex content-container flex-1 items-center justify-between text-white">
          <div>© 2026 Document Upload</div>
          <div className="flex items-center gap-x-2">
            <GitHubIcon /> GitHub
          </div>
        </div>
      </footer>
    </div>
  );
}
