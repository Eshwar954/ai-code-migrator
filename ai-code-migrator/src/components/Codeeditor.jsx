import Editor from "@monaco-editor/react";

const Codeeditor=({value,onchange,language})=>{
    return(
        <Editor
        height="65vh"
        language={language}
        value={value}
        theme="vs-dark"
        options={{
            fontSize:14,
            minimap:{enabled:false},
            scrollBeyondLastLine:false,
            automaticLayout:true
        }}
        onChange={onchange}
        />
    )
}

export default Codeeditor;