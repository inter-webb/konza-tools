# Tool checklist

Updated 2026-12-18. Change a tool's row in the same commit as the tool.

| Box             | Ticked when                                          |
| --------------- | ---------------------------------------------------- |
| **Screen**      | The user can give it input and start it              |
| **Real result** | The output is correct, not simulated                 |
| **Download**    | The user can save the result                         |
| **Tests**       | It has tests and counts toward the 85% coverage gate |
| **Phone**       | Someone has used it on a real, cheap Android phone   |
| **Payment**     | It can be paid for                                   |

A tool is shown as ready once the first four are ticked.

## Stage 1: runs fully in the browser

Built first, in this order. None of these needs a server.

| #   | Tool                         | Screen | Real result | Download | Tests | Phone | Payment | Done |
| --- | ---------------------------- | :----: | :---------: | :------: | :---: | :---: | :-----: | ---- |
| 1   | Image Compress               |   ✅   |     ✅      |    ✅    |  ✅   |  ⬜   |   ⬜    | 4/6  |
| 2   | PDF Merge                    |   ✅   |     ⬜      |    ⬜    |  ⬜   |  ⬜   |   ⬜    | 1/6  |
| 3   | PDF Split                    |   ⬜   |     ⬜      |    ⬜    |  ⬜   |  ⬜   |   ⬜    | 0/6  |
| 4   | PDF Convert (images and PDF) |   ✅   |     ⬜      |    ⬜    |  ⬜   |  ⬜   |   ⬜    | 1/6  |
| 5   | Image Resize                 |   ⬜   |     ⬜      |    ⬜    |  ⬜   |  ⬜   |   ⬜    | 0/6  |
| 6   | Image Convert                |   ⬜   |     ⬜      |    ⬜    |  ⬜   |  ⬜   |   ⬜    | 0/6  |
| 7   | Invoices, quotes, receipts   |   ⬜   |     ⬜      |    ⬜    |  ⬜   |  ⬜   |   ⬜    | 0/6  |
| 8   | CV and cover letter          |   ⬜   |     ⬜      |    ⬜    |  ⬜   |  ⬜   |   ⬜    | 0/6  |
| 9   | QR Code                      |   ⬜   |     ⬜      |    ⬜    |  ⬜   |  ⬜   |   ⬜    | 0/6  |
| 10  | Passport and ID photos       |   ⬜   |     ⬜      |    ⬜    |  ⬜   |  ⬜   |   ⬜    | 0/6  |
| 11  | Background Removal           |   ✅   |     ⬜      |    ⬜    |  ⬜   |  ⬜   |   ⬜    | 1/6  |
| 12  | PDF Compress                 |   ✅   |     ⬜      |    ⬜    |  ⬜   |  ⬜   |   ⬜    | 1/6  |
| 13  | Building materials estimator |   ⬜   |     ⬜      |    ⬜    |  ⬜   |  ⬜   |   ⬜    | 0/6  |
| 14  | Text Extractor               |   ⬜   |     ⬜      |    ⬜    |  ⬜   |  ⬜   |   ⬜    | 0/6  |

### What each one still needs

- **Image Compress:** a check on a real phone. It also shrinks photos to fit 1920×1080; decide
  whether users should control that.
- **PDF Merge:** the old screen joins raw bytes, which gives a broken PDF. Needs a PDF library.
  Choosing and ordering files already works.
- **PDF Split:** the same library as Merge. Choose pages, then download.
- **PDF Convert:** the old screen only renames the file. Images to PDF is easy with the Merge
  library. PDF to images needs a PDF renderer. PDF to Word is not realistic in a browser, so it is
  out of this stage.
- **Image Resize, Image Convert:** can reuse most of Image Compress.
- **Invoices:** form, PDF layout, and remembering the business's own details in `localStorage`.
  Check the ZRA invoice rules first.
- **CV:** form, a few templates, PDF output.
- **QR Code:** a small QR library and a PNG download.
- **Passport photos:** crop to size and a print sheet. Needs confirmed photo sizes per document.
- **Background Removal:** the old screen only clears bright pixels. Needs an in-browser model. Check
  the download size, because users pay for that data.
- **PDF Compress:** the old screen returns the original file and shows an invented size. The hardest
  of the PDF tools: shrinking the images inside a PDF in a browser needs research first.
- **Estimator:** formulas checked by a quantity surveyor, and a price list someone keeps up to date.
- **Text Extractor:** in-browser OCR. Language files are large; check the data cost first.

## Stage 2: needs the backend

| Job                        | Why a browser cannot do it                            | Done |
| -------------------------- | ----------------------------------------------------- | ---- |
| Payment                    | The provider's secret key must stay on a server       | 0%   |
| Word to PDF                | Needs a program such as LibreOffice                   | 0%   |
| Transcription, translation | Needs a paid service or a model too large for a phone | 0%   |

## Before launch

- [ ] Payment flow chosen and built (see
      [architecture](architecture/00-system.md#payment-not-built))
- [ ] Privacy policy and terms for Konza. The old pages belonged to another company and were removed
- [ ] A support contact. The old support form never sent anything and was removed
- [ ] Final icon and share image
- [ ] The four placeholder tools built or their pages removed. They are not linked, but their URLs
      open
