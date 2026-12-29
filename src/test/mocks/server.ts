import { HttpResponse, http } from 'msw';
import { setupServer } from 'msw/node';

const handlers = [
  http.get('/api/documents', () => {
    return HttpResponse.json([]);
  }),
];

export const server = setupServer(...handlers);
