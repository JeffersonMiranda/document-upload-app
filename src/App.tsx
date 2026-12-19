import { useState } from "react";
import { useUploadDocuments } from "./hooks/useUploadDocuments";

import "./App.css";
import UploadIcon from "./components/UploadIcon";
import { UploadArea } from "./components/UploadArea";
import { UploadButton } from "./components/UploadButton";
import { formatMapper, type Format } from "./helpers";
import { CloseButton } from "./components/CloseButton";
import prettyBytes from "pretty-bytes";

type SelectedFileUploadProps = {
	format: Format;
	filename: string;
	filesize: number;
	onRemove: () => void;
};

function SelectedFileUpload({
	format,
	filename,
	filesize,
}: SelectedFileUploadProps) {
	return (
		<div className="flex justify-between">
			<div className="flex gap-x-3 items-center">
				<div className="font-semibold"> {formatMapper(format)}</div>
				<div className="max-w-[500px] truncate text-sm"> {filename}</div>
			</div>

			<div className="flex gap-x-3 items-center">
				<div> {prettyBytes(filesize)}</div>
				<div>
					<CloseButton />
				</div>
			</div>
		</div>
	);
}

export default function App() {
	const [filesToUpload, setFilesToUpload] = useState<File[]>([]);

	const { mutateAsync } = useUploadDocuments();

	console.log("🚀 ~ Home ~ filesToUpload:", filesToUpload);

	async function uploadButtonOnClick() {
		const response = await mutateAsync();

		console.log("🚀 ~ uploadButtonOnClick ~ response:", response);
	}

	return (
		<div className="flex flex-col flex-1 w-full mx-auto">
			<header className="h-32 w-full">
				<div className="flex items-center gap-x-4 mx-auto content-container pt-12">
					<UploadIcon />
					<h1 className="text-3xl">Document Uploader</h1>
				</div>
			</header>

			<main className="flex flex-1 w-full flex-col items-center justify-between mx-auto px-16 bg-gray-100">
				<div className="content-container">
					<UploadArea
						className="mt-10"
						onSelectHandler={(newFiles) => {
							setFilesToUpload((existingFiles) => [
								...existingFiles,
								...newFiles,
							]);
						}}
					/>

					{filesToUpload.length > 0 && (
						<>
							<div className="mt-10 p-2 rounded-sm bg-white">
								<div className="font-semibold mb-5">
									Selected files ({filesToUpload.length})
								</div>

								{filesToUpload.map((file) => {
									return (
										<SelectedFileUpload
											key={file.name}
											format={file.type as Format}
											filename={file.name}
											filesize={file.size}
											onRemove={() => {}}
										/>
									);
								})}
							</div>

							<div className="mt-5 flex justify-center">
								<UploadButton
									disabled={filesToUpload.length === 0}
									onClick={uploadButtonOnClick}
								/>
							</div>
						</>
					)}
				</div>
			</main>

			<footer className="bg-gray-900 w-full h-20 flex">
				<div className="content-container flex-1 flex mx-auto">
					<div className="flex justify-between flex-1 items-center text-white">
						<div>© 2026 Document Upload</div>

						<ul className="flex gap-x-2">
							<li>GitHub</li>
							<li>-</li>
							<li>About</li>
						</ul>
					</div>
				</div>
			</footer>
		</div>
	);
}
