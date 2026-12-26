/**
 * Personal details, left blank on purpose: this file is committed to GitHub.
 *
 * The real values live in private/details.json, which Git ignores. When the
 * site runs locally (npm run dev), local-details.ts fills them in from there.
 * A blank detail shows as a [placeholder], or its link or photo is left out.
 */
export const details = {
  phone: '',
  email: '',
  street: '',
  zelleSendTo: '',
  /** Images: a path from the project folder, e.g. 'private/zelle-qr.svg'. */
  zelleQr: '',
  /** The address inside the QR code. If the code changes, change this too. */
  zelleLink: '',
  /** The family paragraph of the personal statement. */
  family: '',
  pastorPhoto: '',
  couplePhoto: '',
}
