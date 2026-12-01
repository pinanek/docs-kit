import modules from "virtual:docs-kit/content";
import { createDocuments, type DocumentCollection } from "../../content.js";

const documents = createDocuments(modules);

export const getDocument: DocumentCollection["getDocument"] = documents.getDocument;
export const getStaticPaths: DocumentCollection["getStaticPaths"] = documents.getStaticPaths;
export const resolveDocumentLink: DocumentCollection["resolveDocumentLink"] =
  documents.resolveDocumentLink;
export const isApiReference: DocumentCollection["isApiReference"] = documents.isApiReference;
