"use client"

import type { ComponentProps } from "react"

type UploadButtonProps = ComponentProps<"button">

export function UploadButton(props: UploadButtonProps) {
  return (
    <button
      {...props}
      className={`bg-blue-700 text-white py-2 px-5 rounded-md font-semibold disabled:opacity-60 ${props.className}`}
      onSubmit={() => {}}
      type="submit"
    >
      Upload files
    </button>
  )
}
