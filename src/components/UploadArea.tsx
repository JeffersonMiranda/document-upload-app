'use client';

import { type ComponentProps, type Ref, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';

type UploadAreaProps = ComponentProps<'div'> & {
  onSelectHandler: (files: File[]) => void;
  ref?: Ref<HTMLDivElement>;
};

function assignRef<T>(ref: Ref<T> | undefined, value: T | null) {
  if (typeof ref === 'function') {
    ref(value);
  } else if (ref) {
    ref.current = value;
  }
}

export function UploadArea({
  onSelectHandler,
  ref: forwardedRef,
  className,
}: UploadAreaProps) {
  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      onSelectHandler(acceptedFiles);
    },
    [onSelectHandler]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop });
  const { ref: dropzoneRef, ...rootProps } = getRootProps();

  const setRootRef = useCallback(
    (element: HTMLDivElement | null) => {
      assignRef(dropzoneRef, element);
      assignRef(forwardedRef, element);
    },
    [dropzoneRef, forwardedRef]
  );

  return (
    <div
      {...rootProps}
      ref={setRootRef}
      className={`flex h-50 w-full cursor-pointer flex-col items-center justify-center rounded-md border border-dashed text-center transition-colors outline-none focus-visible:ring-2 focus-visible:ring-slate-400 focus-visible:ring-offset-2 ${
        isDragActive
          ? 'border-slate-400 bg-slate-50 text-slate-700'
          : 'border-slate-200/80 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50'
      } ${className ?? ''}`}
    >
      <input {...getInputProps()} />

      <p className="font-bold text-slate-800">Drag & drop files here</p>
      <p className="font-light">or click to browse</p>
      <p className="font-light">PDF, DOC and DOCX are allowed</p>
      <p className="font-light">Up to 2&nbsp;MB</p>

      {<span> {isDragActive ? 'Drop the documents here…' : ''} </span>}
    </div>
  );
}
