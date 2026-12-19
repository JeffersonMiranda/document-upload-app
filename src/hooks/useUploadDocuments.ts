import { useMutation } from '@tanstack/react-query';
import axios from 'axios';

export function useUploadDocuments() {
  const mutation = useMutation({
    mutationFn: (files: File[]) => {
      console.log('🚀 ~ useUploadDocuments ~ files:', files);

      return axios.post(
        'http://upndj3acvv.execute-api.localhost.localstack.cloud:4566/local/documents'
      );
    },
  });

  return mutation;
}
