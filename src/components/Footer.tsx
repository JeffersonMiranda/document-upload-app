import { GitHubIcon } from './GitHubIcon';

export function Footer() {
  return (
    <footer className="flex h-20 w-full bg-gray-900">
      <div className="mx-auto flex content-container flex-1 items-center justify-between px-4 text-white sm:px-8 lg:px-16">
        <div>© 2026 Document Upload</div>
        <div className="flex items-center gap-x-2">
          <GitHubIcon /> GitHub
        </div>
      </div>
    </footer>
  );
}
