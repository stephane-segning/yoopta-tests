import YooptaEditor, {
    createYooptaEditor,
} from "@yoopta/editor";
import Paragraph from "@yoopta/paragraph";
import { useMemo } from "react";

const PLUGINS = [Paragraph];

function App() {
    const editor = useMemo(() => createYooptaEditor(), []);

    return (
        <div className="h-screen bg-base-100 px-48">
            <YooptaEditor editor={editor} plugins={PLUGINS} />
        </div>
    );
}

export default App;
