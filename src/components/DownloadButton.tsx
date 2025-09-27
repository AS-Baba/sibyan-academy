import { Download } from "lucide-react";

export default function DownloadButton() {
  return (
    <a
      href="/assets/downloadableFiles/a8c5863c-baa0-457b-99b0-a34dfeda2ed7.pdf" // move file into /public
      download="Tax_Types.pdf"
      className="inline-flex items-center px-4 py-2 bg-[#056839] text-white font-semibold rounded-lg shadow hover:bg-green-700 transition"
    >
      <Download className="mr-2" size={18} />
      Download Tax Document
    </a>
  );
}
