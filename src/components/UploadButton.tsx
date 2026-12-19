'use client';

import type { ComponentProps } from 'react';

type UploadButtonProps = ComponentProps<'button'>;

export function UploadButton(props: UploadButtonProps) {
  return (
    <button
      {...props}
      className={`rounded-md bg-blue-700 px-5 py-2 font-semibold text-white disabled:opacity-60 ${props.className}`}
      onSubmit={() => {}}
      type="submit"
    >
      Upload files
    </button>
  );
}
