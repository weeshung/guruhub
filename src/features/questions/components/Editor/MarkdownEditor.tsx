import MDEditor from '@uiw/react-md-editor';
import { useEffect, useState } from 'react';
import { Edit, Eye, PlayCircle } from 'lucide-react';

interface MarkdownEditorProps {
  content: string;
  onChange: (content: string) => void;
}

const MarkdownEditor = ({ content, onChange }: MarkdownEditorProps) => {

  // Define custom commands with icons
  const customCommands = [
    {
      name: 'edit', // This is the name of the button
      icon: <Edit />, // Use any icon component
      execute: () => {
        // Handle the action for "edit" mode
      },
    },
    {
      name: 'livePreview', // This is for the live preview mode
      icon: <PlayCircle />,
      execute: () => {
        // Handle the action for live preview mode
      },
    },
    {
      name: 'preview', // This is for the preview mode
      icon: <Eye />,
      execute: () => {
        // Handle the action for preview mode
      },
    },
  ];

  const handleToolbarClick = (type: string) => {
    console.log(type); // You can handle custom actions based on the clicked toolbar button
  };


  return (
    <div className="border rounded-lg overflow-hidden">
    <MDEditor
        value={content}
        onChange={(val) => onChange(val || '')}
        preview="edit"
        height={300}
        className="w-full"
    />
    </div>
  );
};

export default MarkdownEditor;