import { useContext } from 'react';
import { ProcessingDocumentsContext } from './processingDocumentsContext';

export function useProcessingDocuments() {
  const context = useContext(ProcessingDocumentsContext);

  if (!context) {
    throw new Error(
      'useProcessingDocuments must be used within ProcessingDocumentsProvider'
    );
  }

  return context;
}
