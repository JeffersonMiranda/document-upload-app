'use client';

import type { ComponentProps } from 'react';

type UploadButtonProps = ComponentProps<'button'> & {
  isLoading?: boolean;
};

export function UploadButton(props: UploadButtonProps) {
  return (
    <button
      {...props}
      className={`rounded-md bg-blue-700 px-5 py-2 font-semibold text-white hover:cursor-pointer disabled:opacity-60 ${props.className}`}
      type="submit"
    >
      {props.isLoading ? (
        <svg class="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
          <circle
            class="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            stroke-width="4"
          />
          <path
            class="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
          />
        </svg>
      ) : (
        'Upload files'
      )}
    </button>
  );
}
