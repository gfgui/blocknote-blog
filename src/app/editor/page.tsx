'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Editor } from '@/components/editor/dynamic-editor';

export default function BlockNoteEditorPage() {
    const [title, setTitle] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [htmlContent, setHtmlContent] = useState('');
    const [jsonContent, setJsonContent] = useState(null);

    const handleEditorChange = async (editor: any) => {
        const json = editor.document;
        const html = await editor.blocksToFullHTML(json);
        setJsonContent(json);
        setHtmlContent(html);
    };

    const handleSubmit = async () => {
        if (!title.trim() || !htmlContent.trim()) {
            setError('Título ou conteúdo não podem estar vazios');
            return;
        }

        try {
            let response = await fetch('/api/posts', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ title, content: htmlContent, json: jsonContent }),
            });
            console.log(response)
            //router.push('/');
        } catch (err) {
            console.error(err);
            setError('Erro ao publicar, tente novamente.');
        }
    };

    return (
        <div className="max-w-3xl mx-auto p-6 space-y-6">
            <h1 className="text-2xl font-bold">Novo Post</h1>
            <Input
                placeholder="Título do post"
                value={title}
                onChange={(e) => {
                    setTitle(e.target.value);
                    setError(null);
                }}
            />

            <div className="border border-border rounded-md p-2 bg-background">
                <Editor onChange={handleEditorChange} />
            </div>

            {error && <p className="text-red-600">{error}</p>}

            <Button onClick={handleSubmit} className="mt-4">
                Publicar
            </Button>
        </div>
    );
}