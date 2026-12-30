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
      className="flex min-w-0 items-center gap-2 rounded-sm px-2 py-2 text-left"
      aria-invalid={isInvalid}
      aria-describedby={isInvalid ? errorId : undefined}
    >
      <span
        className={`w-11 shrink-0 text-xs font-semibold tracking-wide ${
          isInvalid ? 'text-[var(--accent)]' : 'text-[var(--surface-text)]'
        }`}
      >
        {formatLabel}
      </span>

      <span
        className="min-w-0 flex-1 truncate text-sm font-medium text-[var(--surface-text)]"
        title={filename}
        translate="no"
      >
        {filename}
      </span>

      <div className="flex min-w-0 shrink items-center gap-2 sm:gap-3">
        {isInvalid ? (
          <span
            id={errorId}
            className="max-w-[9.5rem] truncate rounded-sm border border-[color-mix(in_srgb,var(--accent)_30%,var(--surface-border))] bg-[var(--accent-bg)] px-2 py-0.5 text-xs font-medium text-rose-600 sm:max-w-xs"
            title={errorMessage}
          >
            {errorMessage}
          </span>
        ) : null}

        <span className="shrink-0 text-xs font-medium text-[var(--surface-muted)] tabular-nums">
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