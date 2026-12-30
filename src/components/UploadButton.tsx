'use client';

import type { ComponentProps } from 'react';

type UploadButtonProps = Omit<ComponentProps<'button'>, 'type'> & {
  isLoading?: boolean;
};

export function UploadButton({
  isLoading = false,
  className = '',
  disabled,
  children,
  ...buttonProps
}: UploadButtonProps) {
  const isDisabled = Boolean(disabled) || isLoading;

  return (
    <button
      {...buttonProps}
      type="button"
      disabled={isDisabled}
      aria-busy={isLoading}
      className={`cursor-pointer rounded-md bg-blue-700 px-5 py-2 font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 enabled:hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
    >
      {isLoading ? (
        <>
          <svg
            className="mx-auto h-4 w-4 animate-spin motion-reduce:animate-none"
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
          <span className="sr-only">Upload files</span>
        </>
      ) : (
        (children ?? 'Upload files')
      )}
    </button>
  );
}
