import prettyBytes from 'pretty-bytes';
import { useId } from 'react';
import { CloseButton } from './CloseButton';

type SelectedFileUploadProps = {
  formatLabel: string;
  filename: string;
  filesize: number;
  errorMessage: string | null;
  onRemove: () => void;
  closeButtonRef: (element: HTMLButtonElement | null) => void;
  rowRef: (element: HTMLLIElement | null) => void;
};

export function SelectedFileUpload({
  formatLabel,
  filename,
  filesize,
  errorMessage,
  onRemove,
  closeButtonRef,
  rowRef,
}: SelectedFileUploadProps) {
  const errorId = useId();
  const isInvalid = errorMessage !== null;

  return (
    <li
      ref={rowRef}
      tabIndex={isInvalid ? -1 : undefined}
      className="flex min-w-0 items-center gap-2 px-2 py-2 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600"
      aria-invalid={isInvalid}
      aria-describedby={isInvalid ? errorId : undefined}
    >
      <span
        className={`max-w-16 min-w-11 shrink-0 truncate text-xs font-semibold tracking-wide ${
          isInvalid ? 'text-rose-600' : 'text-slate-800'
        }`}
        title={formatLabel}
      >
        {formatLabel}
      </span>

      <span
        className="min-w-0 flex-1 truncate text-sm font-medium text-slate-800"
        title={filename}
        translate="no"
      >
        {filename}
      </span>

      <div className="flex min-w-0 items-center gap-2 sm:gap-3">
        {isInvalid ? (
          <span
            id={errorId}
            className="max-w-[9.5rem] truncate rounded-sm border border-rose-200 bg-rose-50 px-2 py-0.5 text-xs font-medium text-rose-600 sm:max-w-xs"
            title={errorMessage}
          >
            {errorMessage}
          </span>
        ) : null}

        <span className="shrink-0 text-xs font-medium text-slate-600 tabular-nums">
          {prettyBytes(filesize)}
        </span>

        <CloseButton
          ref={closeButtonRef}
          label={`Remove ${filename}`}
          onClick={onRemove}
        />
      </div>
    </li>
  );
}
