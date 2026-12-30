import type {
  DocumentFormat,
  DocumentStatus,
} from '../components/UploadedDocumentFile';

export const MAX_UPLOAD_FILE_SIZE_BYTES = 2 * 1024 * 1024;

const DOCUMENT_FORMATS = [
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
] as const satisfies readonly DocumentFormat[];

const EXTENSION_TO_FORMAT: Record<string, DocumentFormat> = {
  pdf: 'application/pdf',
  doc: 'application/msword',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
};

const FORMAT_MAP: Record<DocumentFormat, string> = {
  'application/pdf': 'PDF',
  'application/msword': 'DOC',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document':
    'DOCX',
};

const STATUS_MAP: Record<DocumentStatus, string> = {
  PROCESSING: 'Processing',
  PROCESSED: 'Uploaded',
  FAILED: 'Failed',
};

export type UploadFileValidationResult =
  | { accepted: true; format: DocumentFormat }
  | { accepted: false; errorMessage: string };

export type InspectedUploadFile = {
  format: DocumentFormat | null;
  formatLabel: string;
  errorMessage: string | null;
};

export function formatMapper(format: DocumentFormat) {
  return FORMAT_MAP[format];
}

export function statusMapper(status: DocumentStatus) {
  return STATUS_MAP[status];
}

function isDocumentFormat(mimeType: string): mimeType is DocumentFormat {
  return DOCUMENT_FORMATS.some((format) => format === mimeType);
}

function getFileExtension(filename: string) {
  const lastDotIndex = filename.lastIndexOf('.');

  if (lastDotIndex < 0 || lastDotIndex === filename.length - 1) {
    return '';
  }

  return filename.slice(lastDotIndex + 1).toLowerCase();
}

function isMissingOrUnknownMimeType(mimeType: string) {
  return mimeType === '' || mimeType === 'application/octet-stream';
}

export function resolveDocumentFormat(file: File): DocumentFormat | null {
  if (isDocumentFormat(file.type)) {
    return file.type;
  }

  if (!isMissingOrUnknownMimeType(file.type)) {
    return null;
  }

  return EXTENSION_TO_FORMAT[getFileExtension(file.name)] ?? null;
}

export function getPendingFormatLabel(file: File) {
  const resolvedFormat = resolveDocumentFormat(file);

  if (resolvedFormat) {
    return formatMapper(resolvedFormat);
  }

  const extension = getFileExtension(file.name);

  if (extension) {
    return extension.toUpperCase();
  }

  return '—';
}

export function inspectUploadFile(file: File): InspectedUploadFile {
  const formatLabel = getPendingFormatLabel(file);
  const format = resolveDocumentFormat(file);

  if (!format) {
    return {
      format: null,
      formatLabel,
      errorMessage: 'Use PDF, DOC, or DOCX.',
    };
  }

  if (file.size > MAX_UPLOAD_FILE_SIZE_BYTES) {
    return {
      format,
      formatLabel,
      errorMessage: 'Must be 2 MB or smaller.',
    };
  }

  return {
    format,
    formatLabel,
    errorMessage: null,
  };
}

export function validateUploadFile(file: File): UploadFileValidationResult {
  const inspection = inspectUploadFile(file);

  if (inspection.errorMessage || !inspection.format) {
    return {
      accepted: false,
      errorMessage: inspection.errorMessage ?? 'Use PDF, DOC, or DOCX.',
    };
  }

  return { accepted: true, format: inspection.format };
}