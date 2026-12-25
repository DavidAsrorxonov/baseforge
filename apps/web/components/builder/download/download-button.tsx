import { Download, LoaderCircle } from "lucide-react";
type DownloadButtonProps = {
  isGenerating: boolean;
  onClick: () => void;
};

export function DownloadButton({ isGenerating, onClick }: DownloadButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={isGenerating}
      aria-busy={isGenerating ? "true" : "false"}
      className="action"
    >
      {isGenerating ? (
        <LoaderCircle size={16} className="animate-spin" />
      ) : (
        <Download size={16} />
      )}
      {isGenerating ? "Preparing..." : "Generate ZIP"}
    </button>
  );
}
