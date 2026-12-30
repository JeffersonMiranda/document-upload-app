'use client';

import { type ComponentProps, type Ref, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';

type UploadAreaProps = ComponentProps<'div'> & {
  onSelectHandler: (files: File[]) => void;
  ref?: Ref<HTMLDivElement>;
};

export function UploadArea(props: UploadAreaProps) {
  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      props.onSelectHandler(acceptedFiles);
    },
    [props.onSelectHandler]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop });
  const { ref: dropzoneRef, ...rootProps } = getRootProps();

  return (
    <div
      {...rootProps}
      ref={(element) => {
        if (typeof dropzoneRef === 'function') {
          dropzoneRef(element);
        } else if (dropzoneRef) {
          dropzoneRef.current = element;
        }

        if (typeof props.ref === 'function') {
          props.ref(element);
        } else if (props.ref) {
          props.ref.current = element;
        }
      }}
      className={`flex h-50 w-full cursor-pointer flex-col items-center justify-center rounded-md border border-dashed border-[var(--surface-border)] bg-[var(--surface)] text-center text-[var(--surface-muted)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-border)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] ${props.className ?? ''}`}
    >
      <input {...getInputProps()} />

      <p className="font-bold text-[var(--surface-text)]">Drag & drop files here</p>
      <p className="font-light">or click to browse</p>
      <p className="font-light">PDF, DOC and DOCX are allowed</p>
      <p className="font-light">
        Up to 2&nbsp;MB
      </p>

      {<span> {isDragActive ? 'Drop the documents here…' : ''} </span>}
    </div>
  );
}
