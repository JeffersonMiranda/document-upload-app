export type Format = 'application/pdf' | 'image/png' | 'text/csv';

const FORMAT_MAP: Record<Format, string> = {
  'application/pdf': 'PDF',
  'image/png': 'PNG',
  'text/csv': 'CSV',
};

export function formatMapper(format: Format) {
  return FORMAT_MAP[format];
}
