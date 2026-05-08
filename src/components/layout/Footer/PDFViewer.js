import React from "react";
import { Document, Page } from "react-pdf";
import PropTypes from "prop-types";

// Set the workerSrc for PDF.js
// pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.js`;

const PDFViewer = ({ pdfUrl }) => {
  return (
    <Document file={pdfUrl}>
      <Page pageNumber={1} />
    </Document>
  );
};
PDFViewer.propTypes = {
  pdfUrl: PropTypes.string.isRequired
};
export default PDFViewer;
