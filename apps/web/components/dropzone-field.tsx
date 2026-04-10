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
import { useEffect, useRef } from "react";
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

  const previewMap = useRef(new Map<string, string>());

  useEffect(() => {
    dropzone.fileStatuses.forEach((file) => {
      if (file.status === "success" && !previewMap.current.has(file.id)) {
        const url = URL.createObjectURL(file.result);
        previewMap.current.set(file.id, url);
      }
    });

    return () => {
      previewMap.current.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [dropzone.fileStatuses]);

  return (
    <Dropzone {...dropzone}>
      <div>
        <div className="flex justify-between">
          <DropzoneDescription>
            Please select up to 10 images
          </DropzoneDescription>
          <DropzoneMessage />
        </div>

        <DropZoneArea>
          <DropzoneTrigger className="flex flex-col items-center gap-4 bg-transparent p-10 text-center text-sm">
            <CloudUploadIcon className="size-8" />
            <div>
              <p className="font-semibold">Upload listing images</p>
              <p className="text-sm text-muted-foreground">
                Click here or drag and drop to upload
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

            {file.status === "success" && (
              <Image
                src={previewMap.current.get(file.id)!}
                alt={file.fileName}
                width={300}
                height={200}
                className="aspect-video object-cover"
                unoptimized
              />
            )}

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