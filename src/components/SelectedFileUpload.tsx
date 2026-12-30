import prettyBytes from 'pretty-bytes';
import { formatMapper } from '../lib/helpers';
import { CloseButton } from './CloseButton';
import type { DocumentFormat } from './UploadedDocumentFile';

type SelectedFileUploadProps = {
  format: DocumentFormat;
  filename: string;
  filesize: number;
  onRemove: () => void;
  closeButtonRef: (element: HTMLButtonElement | null) => void;
};

export function SelectedFileUpload({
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
