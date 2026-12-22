import type { ComponentProps } from 'react';
import { formatMapper, type Format } from '../helpers';
import FallbackImage from './../assets/fallback-image.png';
import prettyBytes from 'pretty-bytes';

export type DocumentStatus = 'PROCESSING' | 'UPLOADED' | 'FAILED';

type UploadedDocumentFileProps = ComponentProps<'div'> & {
  filename: string;
  filesize: number;
  format: string;
  status: DocumentStatus;
  thumbnailLink: string;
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
        className="h-25 w-full object-cover"
        onError={(e) => {
          e.currentTarget.onerror = null;
          e.currentTarget.src = FallbackImage;
        }}
      />
      {/* <div>[{filename}]</div> */}

      <div className="mt-3 flex justify-between">
        <div className="flex justify-between text-sm">
          <div>{prettyBytes(filesize)}</div>
          <div>{formatMapper(format as Format)}</div>
        </div>

        <div className="text-md rounded-4xl bg-blue-600 text-white">
          {status}
        </div>
      </div>
    </div>
  );
}
