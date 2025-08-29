import { useState } from 'react';
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import RichTextEditor from './RichTextEditor';
import MarkdownEditor from './MarkdownEditor';
import { toast } from "sonner";

const ToggleEditor = () => {
  const [isMarkdown, setIsMarkdown] = useState(false);
  const [content, setContent] = useState('');

  const handleToggle = () => {
    setIsMarkdown(!isMarkdown);
    toast.success(`Switched to ${!isMarkdown ? 'Markdown' : 'Rich Text'} editor`);
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-4">
      <div className="flex items-center space-x-2">
        <Switch
          id="editor-mode"
          checked={isMarkdown}
          onCheckedChange={handleToggle}
        />
        <Label htmlFor="editor-mode">
          {isMarkdown ? 'Markdown Mode' : 'Rich Text Mode'}
        </Label>
      </div>

      {isMarkdown ? (
        <MarkdownEditor content={content} onChange={setContent} />
      ) : (
        <RichTextEditor content={content} onChange={setContent} />
      )}
    </div>
  );
};

export default ToggleEditor;
