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
    <div className="flex min-w-0 justify-between gap-2 text-left">
      <div className="flex min-w-0 flex-1 items-center justify-start gap-x-3">
        <div className="shrink-0 font-semibold">{formatMapper(format)}</div>
        <div
          className="min-w-0 flex-1 truncate text-left text-sm"
          title={filename}
        >
          {filename}
        </div>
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
