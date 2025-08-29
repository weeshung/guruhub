"use client"

import { ToolEditor } from "@/features/questions/components/test/ToolEditor-test"
import { useEditor, EditorContent } from "@tiptap/react"
import Starterkit from "@tiptap/starter-kit"
import Heading from "@tiptap/extension-heading"

type Props = {
    description: string
    onChange: (richText: string) => void
}

export const Tiptap = ({
    description,
    onChange
}: Props) => {

    const editor = useEditor({
        extensions: [
            Starterkit.configure({}), 
            Heading.configure({
                HTMLAttributes: {
                    class: "text-xl font-bold",
                    levels: [2]
                }
            })
        ],
        content: description,
        editorProps: {
            attributes: {
                class: "rounded-md border min-h-[150px] border-input bg-background"
            }
        },
        onUpdate({ editor }) {
            onChange(editor.getHTML())
            console.log(editor.getHTML())
        }
    })

    return (
        <div className="flex flex-col justify-stretch min-h-[250px]">
            <ToolEditor editor={editor} />
            <EditorContent editor = {editor}/>
        </div>
    )
}
