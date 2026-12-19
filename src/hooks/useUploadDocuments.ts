import { useMutation } from '@tanstack/react-query';
import axios from 'axios';

const DOCUMENTS_ENDPOINT =
  'http://upndj3acvv.execute-api.localhost.localstack.cloud:4566/local/documents';

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export function useUploadDocuments() {
  return useMutation({
    mutationFn: async (files: File[]) => {
      const formData = new FormData();

      for (const file of files) {
        formData.append('files', file);
      }

      const [response] = await Promise.all([
        axios.post(DOCUMENTS_ENDPOINT, formData),
        sleep(500),
      ]);

      return response;
    },
  });
}
