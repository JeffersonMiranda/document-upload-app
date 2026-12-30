import type { ComponentProps } from 'react';
import { formatMapper, statusMapper } from '../lib/helpers';
import FallbackImage from './../assets/fallback-image.png';
import prettyBytes from 'pretty-bytes';
import type { components } from '../types/api';
import { useDeleteDocuments } from '../hooks/useDeleteDocuments';
import { toast } from 'sonner';
import { TrashIcon } from './TrashIcon';
import { DownloadFileIcon } from './DownloadFileIcon';

export type DocumentStatus = components['schemas']['DocumentStatus'];
export type DocumentFormat = components['schemas']['DocumentFormat'];

type UploadedDocumentFileProps = ComponentProps<'div'> & {
  documentId: string;
  filename: string;
  filesize: number;
  format: DocumentFormat;
  status: DocumentStatus;
  thumbnailLink: string;
  fileUrl: string;
  isUnconfirmed?: boolean;
  confirmationTimedOut?: boolean;
};

const actionControlClassName =
  'inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-600';

const STATUS_CLASS: Record<DocumentStatus, string> = {
  PROCESSING: 'bg-amber-500 text-white',
  PROCESSED: 'bg-emerald-600 text-white',
  FAILED: 'bg-rose-600 text-white',
};

export function UploadedDocumentFile({
  documentId,
  filename,
  filesize,
  format,
  status,
  thumbnailLink,
  fileUrl,
  isUnconfirmed = false,
  confirmationTimedOut = false,
  className,
  ...props
}: UploadedDocumentFileProps) {
  const { mutateAsync, isPending } = useDeleteDocuments();
  const canRetrieveFile = status === 'PROCESSED' && fileUrl.length > 0;
  const canDeleteDocument = !isUnconfirmed && status !== 'PROCESSING';

  async function onDeleteDocumentHandler() {
    try {
      await mutateAsync(documentId);

      toast.success('Document successfully deleted!');
    } catch (error) {
      console.error(error);

      toast.error(error as string);
    }
  }

  const cardClassName = isUnconfirmed
    ? 'flex min-w-0 flex-col rounded-sm border border-dashed border-amber-300 bg-amber-50/40 p-2'
    : 'flex min-w-0 flex-col rounded-sm border border-slate-200/80 bg-white p-2';

  return (
    <div className={cardClassName} {...props}>
      <div className="flex h-28 w-full items-center justify-center overflow-hidden rounded-sm bg-slate-100">
        {isUnconfirmed ? (
          <div className="flex flex-col items-center gap-2 text-amber-700">
            <svg
              className="h-8 w-8 animate-spin motion-reduce:animate-none"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
              />
            </svg>
            <span className="text-xs font-medium">Processing</span>
          </div>
        ) : (
          <img
            src={thumbnailLink || FallbackImage}
            alt={filename}
            className="h-full w-full rounded-sm object-cover"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = FallbackImage;
            }}
          />
        )}
      </div>

      <p
        className="mt-2 w-full truncate text-left text-sm font-semibold text-slate-800"
        title={filename}
      >
        {filename}
      </p>

      <div className="mt-2.5 flex items-center justify-between gap-2">
        <div className="flex min-w-0 flex-1 items-center gap-1.5 truncate text-xs font-medium text-slate-600">
          <span className="whitespace-nowrap">{prettyBytes(filesize)}</span>
          <span className="text-slate-300">|</span>
          <span className="truncate">{formatMapper(format)}</span>
        </div>

        <span
          className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-medium ${STATUS_CLASS[status]}`}
        >
          {statusMapper(status)}
        </span>
      </div>

      {confirmationTimedOut ? (
        <p className="mt-2 text-left text-xs text-amber-800">
          Processing could not be confirmed within 60 seconds. Refresh the list
          to check again.
        </p>
      ) : null}

      <div className="mt-3 flex justify-between">
        {canRetrieveFile ? (
          <a
            href={fileUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Download ${filename}`}
            className={actionControlClassName}
          >
            <DownloadFileIcon />
          </a>
        ) : (
          <button
            type="button"
            disabled
            aria-label={`Download ${filename} (unavailable)`}
            className={`${actionControlClassName} cursor-not-allowed opacity-60`}
          >
            <DownloadFileIcon />
          </button>
        )}

        <button
          type="button"
          aria-label={`Delete ${filename}`}
          disabled={!canDeleteDocument || isPending}
          className={`${actionControlClassName} text-slate-700 disabled:cursor-not-allowed disabled:opacity-60 ${isPending ? 'animate-spin' : ''}`}
          onClick={onDeleteDocumentHandler}
        >
          <TrashIcon />
        </button>
      </div>
    </div>
  );
}
