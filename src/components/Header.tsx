import UploadIcon from './UploadIcon';

export function Header() {
  return (
    <header className="h-32 w-full">
      <div className="mx-auto flex content-container items-center gap-x-4 pt-12">
        <UploadIcon />
        <h1 className="text-3xl">Document Uploader</h1>
      </div>
    </header>
  );
}
