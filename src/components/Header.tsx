import UploadIcon from './UploadIcon';

export function Header() {
  return (
    <header className="h-32 w-full">
      <div className="content-container mx-auto flex items-center gap-x-4 px-4 pt-12 sm:px-8 lg:px-16">
        <UploadIcon />
        <h1 className="text-3xl">Document Uploader</h1>
      </div>
    </header>
  );
}
