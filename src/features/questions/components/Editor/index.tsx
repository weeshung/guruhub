import ToggleEditor from "@/features/questions/components/Editor/ToggleEditor";

const Index = () => {
  return (
    <div className="min-h-screen p-8 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-center">Rich Text & Markdown Editor</h1>
        <ToggleEditor />
      </div>
    </div>
  );
};

export default Index;