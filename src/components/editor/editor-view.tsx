'use client';
// Note: Você está usando BlockNoteView do @blocknote/mantine e @blocknote/core/fonts/inter.css
// Certifique-se de ter essas dependências instaladas e configuradas corretamente.
// Se não estiver usando o tema Mantine, o BlockNoteViewRaw do @blocknote/react é o padrão.
import { BlockNoteView } from "@blocknote/shadcn";
import '@blocknote/core/fonts/inter.css';
import "@blocknote/shadcn/style.css";
import {
  useCreateBlockNote,
} from "@blocknote/react";

interface ReadOnlyEditorProps {
  initialContent: any; // O conteúdo que será exibido (JSON do BlockNote)
}

export default function ReadOnlyEditor({ initialContent }: ReadOnlyEditorProps) {
  // Cria a instância do editor, passando o conteúdo inicial.
  // Não precisamos de um onChange aqui, pois é somente leitura.
  const editor = useCreateBlockNote({
    initialContent: initialContent || [{ type: 'paragraph', content: 'Nenhum conteúdo para exibir.' }],
  });

  // É uma boa prática adicionar uma verificação de carregamento
  if (!editor) {
    return <p className="text-center text-muted-foreground py-20">Carregando visualização do editor...</p>;
  }

  return (

    <BlockNoteView editor={editor} editable={false} theme="light" shadCNComponents={{}} />
  );
}