'use client';

import {
  FormattingToolbar,
  useCreateBlockNote,
} from "@blocknote/react";
import { BlockNoteView } from "@blocknote/shadcn";
import "@blocknote/shadcn/style.css";
import { useEffect } from "react";

interface EditorProps {
  onChange?: (editor: any) => void;
}

export default function Editor({ onChange }: EditorProps) {
  const editor = useCreateBlockNote();

  useEffect(() => {
    if (editor && onChange) {
      const handleUpdate = () => onChange(editor);
      editor._tiptapEditor.on('update', handleUpdate);
      return () => {
        editor._tiptapEditor.off('update', handleUpdate);
      };
    }
  }, [editor, onChange]);

  return (
    <BlockNoteView editor={editor} shadCNComponents={{}} theme="light" formattingToolbar={false}>
      <FormattingToolbar/>
    </BlockNoteView>
  );
}