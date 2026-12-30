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
  onDeleteFileSuccessfully: () => void;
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
  className,
  onDeleteFileSuccessfully,
  ...props
}: UploadedDocumentFileProps) {
  const { mutateAsync, isPending } = useDeleteDocuments();
  const canRetrieveFile = status === 'PROCESSED' && fileUrl.length > 0;

  console.log('🚀 ~ UploadedDocumentFile ~ canRetrieveFile:', canRetrieveFile);

  async function onDeleteDocumentHandler() {
    try {
      await mutateAsync(documentId);

      onDeleteFileSuccessfully();

      toast.success('Document successfully deleted!');
    } catch (error) {
      console.error(error);

      toast.error(error as string);
    }
  }

  return (
    <div
      className="flex flex-col rounded-sm border border-slate-200/80 bg-white p-2"
      {...props}
    >
      <div className="flex h-28 w-full items-center justify-center overflow-hidden rounded-sm bg-slate-100">
        <img
          src={thumbnailLink || FallbackImage}
          alt={filename}
          className="h-full w-full rounded-sm object-cover"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = FallbackImage;
          }}
        />
      </div>

      <p
        className="mt-2 w-full truncate text-left text-sm font-semibold text-slate-800"
        title={filename}
      >
        {filename}
      </p>

      <div className="mt-2.5 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 truncate text-xs font-medium text-slate-600">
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
          disabled={isPending}
          className={`${actionControlClassName} text-slate-700 disabled:cursor-not-allowed disabled:opacity-60 ${isPending ? 'animate-spin' : ''}`}
          onClick={onDeleteDocumentHandler}
        >
          <TrashIcon />
        </button>
      </div>
    </div>
  );
}
