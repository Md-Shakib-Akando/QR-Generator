export type QrKind = "URL" | "TEXT";

export type CreatedQr = {
  kind: QrKind;
  /** Exactly what is encoded in the QR: the website URL or the text-card link. */
  payload: string;
  png: string;
  svg: string;
};
