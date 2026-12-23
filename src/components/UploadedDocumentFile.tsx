import type { ComponentProps } from 'react';
import { formatMapper, statusMapper } from '../helpers';
import FallbackImage from './../assets/fallback-image.png';
import prettyBytes from 'pretty-bytes';
import type { components } from '../types/api';

export type DocumentStatus = components['schemas']['DocumentStatus'];
export type DocumentFormat = components['schemas']['DocumentFormat'];

type UploadedDocumentFileProps = ComponentProps<'div'> & {
  filename: string;
  filesize: number;
  format: DocumentFormat;
  status: DocumentStatus;
  thumbnailLink: string;
};

const STATUS_CLASS: Record<DocumentStatus, string> = {
  PROCESSING: 'bg-amber-500 text-white',
  PROCESSED: 'bg-emerald-600 text-white',
  FAILED: 'bg-rose-600 text-white',
};

export function UploadedDocumentFile({
  filename,
  filesize,
  format,
  status,
  thumbnailLink,
  className,
  ...props
}: UploadedDocumentFileProps) {
  return (
    <div className="h-40 rounded-sm bg-white p-2" {...props}>
      <img
        src={thumbnailLink || FallbackImage}
        alt={filename}
        className="h-25 w-full rounded-sm object-cover"
        onError={(e) => {
          e.currentTarget.onerror = null;
          e.currentTarget.src = FallbackImage;
        }}
      />
      {/* <div>[{filename}]</div> */}

      <div className="mt-3 flex justify-between">
        <div className="flex justify-between gap-x-0.5 text-sm font-medium">
          <div>{prettyBytes(filesize)}</div> |<div>{formatMapper(format)}</div>
        </div>

        <div
          className={`rounded-4xl px-3 py-1 text-sm ${STATUS_CLASS[status]}`}
        >
          {statusMapper(status)}
        </div>
      </div>
    </div>
  );
}
