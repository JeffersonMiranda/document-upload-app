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
  onDeleteFileSuccessfully: () => void;
};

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
  className,
  onDeleteFileSuccessfully,
  ...props
}: UploadedDocumentFileProps) {
  const { mutateAsync, isPending } = useDeleteDocuments();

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

      {/* <div>[{filename}]</div> */}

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
        <div role="button" className="cursor-pointer">
          <DownloadFileIcon />
        </div>

        <div
          role="button"
          className={`cursor-pointer ${isPending ? 'animate-spin' : ''}`}
          onClick={onDeleteDocumentHandler}
        >
          <TrashIcon />
        </div>
      </div>
    </div>
  );
}
