import { EditorContent, useEditor } from '@tiptap/react';
import Link from '@tiptap/extension-link';
import Placeholder from '@tiptap/extension-placeholder';
import StarterKit from '@tiptap/starter-kit';
import Underline from '@tiptap/extension-underline';
import {
    Bold,
    Heading2,
    Heading3,
    Italic,
    Link2,
    List,
    ListOrdered,
    Quote,
    Redo2,
    Strikethrough,
    Underline as UnderlineIcon,
    Undo2,
} from 'lucide-react';
import { type ReactNode, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';

type Props = {
    /** Initial HTML when the editor mounts (e.g. existing post body). */
    initialHtml: string;
    /** Change when switching posts so the editor reloads content. */
    resetKey: string | number;
    onHtmlChange: (html: string) => void;
    placeholder?: string;
    disabled?: boolean;
};

export default function BlogRichEditor({ initialHtml, resetKey, onHtmlChange, placeholder, disabled }: Props) {
    const editor = useEditor(
        {
            immediatelyRender: false,
            editable: !disabled,
            extensions: [
                StarterKit.configure({
                    heading: { levels: [2, 3] },
                    bulletList: { HTMLAttributes: { class: 'list-disc pl-5' } },
                    orderedList: { HTMLAttributes: { class: 'list-decimal pl-5' } },
                }),
                Underline,
                Link.configure({
                    openOnClick: false,
                    HTMLAttributes: { class: 'font-medium text-primary underline underline-offset-2' },
                }),
                Placeholder.configure({
                    placeholder: placeholder ?? 'Write your article — headings, lists, links, and emphasis…',
                }),
            ],
            content: initialHtml,
            editorProps: {
                attributes: {
                    class: cn(
                        'tiptap min-h-[280px] max-w-none px-4 py-3 text-sm leading-relaxed text-slate-800',
                        'prose prose-slate prose-headings:scroll-mt-24 prose-p:my-2 prose-li:my-0.5 max-w-none',
                        'focus:outline-none',
                    ),
                },
            },
            onUpdate: ({ editor: ed }) => {
                onHtmlChange(ed.getHTML());
            },
        },
        [resetKey],
    );

    useEffect(() => {
        if (editor) {
            editor.setEditable(!disabled);
        }
    }, [editor, disabled]);

    if (!editor) {
        return <div className="min-h-[320px] animate-pulse rounded-lg border border-slate-200 bg-slate-50" aria-hidden />;
    }

    const setLink = () => {
        const previous = editor.getAttributes('link').href as string | undefined;
        const next = window.prompt('Link URL', previous ?? 'https://');
        if (next === null) {
            return;
        }
        if (next === '') {
            editor.chain().focus().extendMarkRange('link').unsetLink().run();
            return;
        }
        editor.chain().focus().extendMarkRange('link').setLink({ href: next }).run();
    };

    return (
        <div className={cn('rounded-lg border border-slate-200 bg-white shadow-sm', disabled && 'pointer-events-none opacity-60')}>
            <div className="flex flex-wrap items-center gap-0.5 border-b border-slate-200 bg-slate-50/80 px-2 py-2">
                <ToolbarBtn
                    label="Bold"
                    active={editor.isActive('bold')}
                    onClick={() => editor.chain().focus().toggleBold().run()}
                    icon={<Bold className="h-4 w-4" />}
                />
                <ToolbarBtn
                    label="Italic"
                    active={editor.isActive('italic')}
                    onClick={() => editor.chain().focus().toggleItalic().run()}
                    icon={<Italic className="h-4 w-4" />}
                />
                <ToolbarBtn
                    label="Underline"
                    active={editor.isActive('underline')}
                    onClick={() => editor.chain().focus().toggleUnderline().run()}
                    icon={<UnderlineIcon className="h-4 w-4" />}
                />
                <ToolbarBtn
                    label="Strikethrough"
                    active={editor.isActive('strike')}
                    onClick={() => editor.chain().focus().toggleStrike().run()}
                    icon={<Strikethrough className="h-4 w-4" />}
                />
                <Separator orientation="vertical" className="mx-1 h-7" />
                <ToolbarBtn
                    label="Heading 2"
                    active={editor.isActive('heading', { level: 2 })}
                    onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
                    icon={<Heading2 className="h-4 w-4" />}
                />
                <ToolbarBtn
                    label="Heading 3"
                    active={editor.isActive('heading', { level: 3 })}
                    onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
                    icon={<Heading3 className="h-4 w-4" />}
                />
                <Separator orientation="vertical" className="mx-1 h-7" />
                <ToolbarBtn
                    label="Bullet list"
                    active={editor.isActive('bulletList')}
                    onClick={() => editor.chain().focus().toggleBulletList().run()}
                    icon={<List className="h-4 w-4" />}
                />
                <ToolbarBtn
                    label="Numbered list"
                    active={editor.isActive('orderedList')}
                    onClick={() => editor.chain().focus().toggleOrderedList().run()}
                    icon={<ListOrdered className="h-4 w-4" />}
                />
                <ToolbarBtn
                    label="Quote"
                    active={editor.isActive('blockquote')}
                    onClick={() => editor.chain().focus().toggleBlockquote().run()}
                    icon={<Quote className="h-4 w-4" />}
                />
                <Separator orientation="vertical" className="mx-1 h-7" />
                <ToolbarBtn
                    label="Link"
                    active={editor.isActive('link')}
                    onClick={setLink}
                    icon={<Link2 className="h-4 w-4" />}
                />
                <Separator orientation="vertical" className="mx-1 h-7" />
                <ToolbarBtn
                    label="Undo"
                    onClick={() => editor.chain().focus().undo().run()}
                    disabled={!editor.can().undo()}
                    icon={<Undo2 className="h-4 w-4" />}
                />
                <ToolbarBtn
                    label="Redo"
                    onClick={() => editor.chain().focus().redo().run()}
                    disabled={!editor.can().redo()}
                    icon={<Redo2 className="h-4 w-4" />}
                />
            </div>
            <EditorContent editor={editor} />
        </div>
    );
}

function ToolbarBtn({
    label,
    icon,
    active,
    onClick,
    disabled,
}: {
    label: string;
    icon: ReactNode;
    active?: boolean;
    onClick: () => void;
    disabled?: boolean;
}) {
    return (
        <Button
            type="button"
            variant="ghost"
            size="icon"
            className={cn('h-8 w-8 shrink-0', active && 'bg-primary/15 text-primary')}
            aria-label={label}
            title={label}
            onClick={onClick}
            disabled={disabled}
        >
            {icon}
        </Button>
    );
}
