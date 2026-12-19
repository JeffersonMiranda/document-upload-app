'use client';

import { type ComponentProps, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';

type UploadAreaProps = ComponentProps<'div'> & {
  onSelectHandler: (files: File[]) => void;
};

export function UploadArea(props: UploadAreaProps) {
  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      props.onSelectHandler(acceptedFiles);
    },
    [props.onSelectHandler]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop });

  return (
    <div
      {...getRootProps()}
      className={`flex h-50 w-200 cursor-pointer flex-col items-center justify-center rounded-md border border-dashed bg-white text-center ${props.className}`}
    >
      <input {...getInputProps()} />

      <p className="font-bold"> Drag & drop files here </p>
      <p className="font-light"> or click to browse </p>
      <p className="font-light"> PDF, JPG and PNG are allowed </p>
      <p className="font-light"> Up to 10MB </p>

      {<span> {isDragActive ? 'Drop the documents here...' : ''} </span>}
    </div>
  );
}
