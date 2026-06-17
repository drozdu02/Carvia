import {
  Dropzone,
  DropZoneArea,
  DropzoneDescription,
  DropzoneFileList,
  DropzoneFileListItem,
  DropzoneMessage,
  DropzoneRemoveFile,
  DropzoneTrigger,
  useDropzone
} from "@/components/dropzone";
import { CloudUploadIcon, Trash2Icon } from "lucide-react";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ControllerRenderProps, FieldValues } from "react-hook-form";

interface DropzoneFieldProps<T extends FieldValues> {
  field: ControllerRenderProps<T>;
}

export const DropzoneField = <T extends FieldValues>({
  field,
}: DropzoneFieldProps<T>) => {
  const dropzone = useDropzone<File, string>({
    onDropFile: async (file) => {
      return {
        status: "success",
        result: file,
      };
    },

    validation: {
      accept: { "image/*": [".png", ".jpg", ".jpeg"] },
      maxSize: 10 * 1024 * 1024,
      maxFiles: 10,
    },

    onFileUploaded: (file) => {
      field.onChange([...(field.value || []), file]);
    },

    onRemoveFile: async (id) => {
      const fileStatus = dropzone.fileStatuses.find((f) => f.id === id);
      if (!fileStatus || fileStatus.status !== "success") return;

      field.onChange(
        (field.value || []).filter((f: File) => f !== fileStatus.result),
      );
    },
  });

  const [previewUrls, setPreviewUrls] = useState<Record<string, string>>({});
  const previewUrlsRef = useRef<Record<string, string>>({});

  useEffect(() => {
    setPreviewUrls((current) => {
      const next = { ...current };
      let changed = false;
      const activeIds = new Set(dropzone.fileStatuses.map((file) => file.id));

      for (const file of dropzone.fileStatuses) {
        if (file.status === "success" && !next[file.id]) {
          next[file.id] = URL.createObjectURL(file.result);
          changed = true;
        }
      }

      for (const [id, url] of Object.entries(next)) {
        if (!activeIds.has(id)) {
          URL.revokeObjectURL(url);
          delete next[id];
          changed = true;
        }
      }

      if (changed) {
        previewUrlsRef.current = next;
      }

      return changed ? next : current;
    });
  }, [dropzone.fileStatuses]);

  useEffect(() => {
    return () => {
      Object.values(previewUrlsRef.current).forEach((url) =>
        URL.revokeObjectURL(url),
      );
    };
  }, []);

  return (
    <Dropzone {...dropzone}>
      <div>
        <div className="flex justify-between">
          <DropzoneDescription>
            Możesz dodać maksymalnie 10 zdjęć
          </DropzoneDescription>
          <DropzoneMessage />
        </div>

        <DropZoneArea>
          <DropzoneTrigger className="flex flex-col items-center gap-4 bg-transparent p-10 text-center text-sm">
            <CloudUploadIcon className="size-8" />
            <div>
              <p className="font-semibold">Dodaj zdjęcia ogłoszenia</p>
              <p className="text-sm text-muted-foreground">
                Kliknij tutaj lub przeciągnij pliki
              </p>
            </div>
          </DropzoneTrigger>
        </DropZoneArea>
      </div>

      <DropzoneFileList className="grid grid-cols-3 gap-3 p-0">
        {dropzone.fileStatuses.map((file) => (
          <DropzoneFileListItem
            key={file.id}
            file={file}
            className="overflow-hidden rounded-md bg-secondary p-0 shadow-sm"
          >
            {file.status === "pending" && (
              <div className="aspect-video animate-pulse bg-black/20" />
            )}

            {file.status === "success" &&
              (previewUrls[file.id] ? (
                <Image
                  src={previewUrls[file.id]}
                  alt={file.fileName}
                  width={300}
                  height={200}
                  className="aspect-video object-cover"
                  unoptimized
                />
              ) : (
                <div className="aspect-video animate-pulse bg-black/20" />
              ))}

            <div className="flex items-center justify-between p-2 pl-4">
              <div className="min-w-0">
                <p className="truncate text-sm">{file.fileName}</p>
                <p className="text-xs text-muted-foreground">
                  {(file.file.size / (1024 * 1024)).toFixed(2)} MB
                </p>
              </div>

              <DropzoneRemoveFile
                variant="ghost"
                className="shrink-0 hover:outline"
              >
                <Trash2Icon className="size-4" />
              </DropzoneRemoveFile>
            </div>
          </DropzoneFileListItem>
        ))}
      </DropzoneFileList>
    </Dropzone>
  );
};