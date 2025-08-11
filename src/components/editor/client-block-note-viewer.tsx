'use client';

import { useCreateBlockNote, BlockNoteViewRaw } from '@blocknote/react';
import '@blocknote/core/style.css';

interface ClientBlockNoteViewerProps {
  initialContent: any; // O ideal é tipar melhor isso, como Block[] ou Doc.
}

export default function ClientBlockNoteViewer({ initialContent }: ClientBlockNoteViewerProps) {
  // Garante que initialContent seja um array, mesmo que o valor passado seja nulo/indefinido
  // e que tenha pelo menos um bloco de parágrafo vazio se estiver realmente vazio.
  const contentToUse = initialContent && Array.isArray(initialContent) && initialContent.length > 0
    ? initialContent
    : [{ type: 'paragraph', content: '' }]; // Fallback para um parágrafo vazio

  const editor = useCreateBlockNote({
    initialContent: contentToUse,
  });

  // É uma boa prática adicionar uma verificação de carregamento aqui também,
  // caso o editor leve um tempo para inicializar (embora useCreateBlockNote seja geralmente síncrono).
  if (!editor) {
    return <p className="text-center text-muted-foreground py-20">Carregando conteúdo...</p>;
  }

  return (
    <BlockNoteViewRaw editor={editor} editable={false} className="prose max-w-none" />
  );
}