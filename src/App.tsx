import { DocumentList } from './components/DocumentList';
import { FileUploadSection } from './components/FileUploadSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { ProcessingDocumentsProvider } from './hooks/ProcessingDocumentsProvider';

export default function App() {
  return (
    <ProcessingDocumentsProvider>
      <div className="mx-auto flex w-full flex-1 flex-col">
        <Header />

        <main className="mx-auto flex w-full min-w-0 flex-1 flex-col items-center justify-between bg-gray-100 px-4 sm:px-8 lg:px-16">
          <div className="content-container min-w-0">
            <FileUploadSection />
            <DocumentList />
          </div>
        </main>

        <Footer />
      </div>
    </ProcessingDocumentsProvider>
  );
}
