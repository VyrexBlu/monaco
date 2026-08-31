import * as monaco from "monaco-editor";

const editor = monaco.editor.create(
    document.getElementById("editor"),
    {
        value: `-- R7Serverside`,
        language: "lua",
        theme: "vs-dark",

        automaticLayout: true,

        minimap: {
            enabled: true
        },

        fontSize: 14,
        tabSize: 4,
        insertSpaces: true,

        padding: {
            top: 10,
            bottom: 10
        }
    }
);