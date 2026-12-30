import type {
  DocumentFormat,
  DocumentStatus,
} from '../components/UploadedDocumentFile';

const FORMAT_MAP: Record<DocumentFormat, string> = {
  'application/pdf': 'PDF',
  'image/png': 'PNG',
  'image/jpeg': 'JPEG',
  'text/csv': 'CSV',
};

export function formatMapper(format: DocumentFormat) {
  return FORMAT_MAP[format];
}

const STATUS_MAP: Record<DocumentStatus, string> = {
  PROCESSING: 'Processing',
  PROCESSED: 'Uploaded',
  FAILED: 'Failed',
};

export function statusMapper(status: DocumentStatus) {
  console.log('🚀 ~ statusMapper ~ status:', status);
  return STATUS_MAP[status];
}
