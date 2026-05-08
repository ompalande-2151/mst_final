import React from "react";
import PropTypes from "prop-types";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";

const modules = {
  toolbar: [
    // Formatting headers and font
    [{ font: [] }, { size: [] }],
    [{ header: [1, 2, 3, 4, 5, 6, false] }],
    ["bold", "italic", "underline", "strike", "blockquote", "code-block"],
    [{ color: [] }, { background: [] }],
    // [{ script: "sub" }, { script: "super" }],
    [{ list: "ordered" }, { list: "bullet" }],
    // [{ indent: "-1" }, { indent: "+1" }],
    [{ align: [] }],
    // [{ direction: "rtl" }],
    // ["link", "image", "video"],
    ["clean"]
  ],
  clipboard: {
    matchVisual: false // Disable visual paste styling
  }
};

function Editor({ quillValue, handleChangeQuill }) {
  return (
    <ReactQuill
      theme="snow"
      value={quillValue}
      onChange={handleChangeQuill}
      placeholder="Add a Description..."
      modules={modules}
    />
  );
}

Editor.propTypes = {
  quillValue: PropTypes.string,
  handleChangeQuill: PropTypes.func
};

export default Editor;
