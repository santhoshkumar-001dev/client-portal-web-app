import { Button } from "@chakra-ui/react";
import { LuDownload } from "react-icons/lu";

// TODO: Handle this
const FileBlobDownloadButton = ({ url }: { url: string }) => {
  const fileUrl = url;

  const handleDownload = async () => {
    try {
      const response = await fetch(fileUrl);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);

      const a = document.createElement("a");
      a.href = url;
      a.download = "no-access-image.png"; // name for the downloaded file
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Download failed:", err);
    }
  };

  return (
    <Button
      onClick={handleDownload}
      size={"xs"}
      colorPalette={"green"}
      variant={"subtle"}
      // className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
    >
      <LuDownload />
    </Button>
  );
};

export default FileBlobDownloadButton;
