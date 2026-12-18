---
description: Convert PDF to Excel (.xlsx) or CSV free. Detects tables in invoices, reports and bank statements, turns figures into real numbers, and never uploads your file.
---
## Why convert a PDF to Excel?

A lot of important numbers arrive as PDFs: bank and card statements, price lists, invoices, sales reports, class lists and timesheets. As soon as you need to add them up, filter, sort or chart them, you need the data in a spreadsheet. Retyping it is slow and error-prone. The **PDF to Excel** converter on TiemTool detects the tables in your PDF and turns them into an Excel file (.xlsx) or a CSV file in seconds.

The tool runs directly in your browser. Your PDF is never sent to a server, which matters a great deal when you are working with account statements, payroll or customer data. There is no sign-up, no usage limit and no watermark.

## How to convert PDF to Excel

1. Click **Choose file** or drag a PDF containing tables onto the drop area at the top of the page.
2. The tool reads every page and shows how many rows it found. The table from the first page with data appears in the preview.
3. Choose how to export: keep **One sheet per PDF page** ticked to give each page its own worksheet, or untick it to **combine everything into a single sheet**, which is handy for long statements and lists that run across many pages.
4. Keep **Convert numbers** ticked if you want Excel to treat figures as numbers you can calculate with straight away.
5. Click **Download Excel (.xlsx)** or **Download CSV**.

## How table detection works

A PDF does not store tables the way Excel does. Inside, it is just pieces of text placed at particular coordinates on the page. The converter rebuilds the table in three steps:

- **Grouping rows**: pieces of text at the same height on the page are placed in the same row.
- **Splitting cells**: within each row, text that sits close together is joined into one cell, and a wide gap between two pieces of text is treated as a column boundary.
- **Aligning columns**: the starting positions of cells across the whole page are clustered into columns, so the data lines up in the right column in Excel.

When converting numbers, the tool understands both international formats (1,250,000 or 7.5) and the European and Vietnamese style (1.250.000 or 7,5). Cells containing letters, percentages or long codes are kept as text so leading zeros are not lost.

## Documents that convert best

- Bank, card and e-wallet statements downloaded from online banking.
- Invoices, delivery notes and quotes from accounting or point-of-sale software.
- Reports exported from management, ERP or CRM systems.
- Grade sheets, class lists and staff lists.
- Price lists and product catalogues with clear columns.

What they have in common is that they were generated directly by software, contain real text and have neatly aligned columns.

## Limitations and how to work around them

- **Merged cells** spanning several columns or rows: the data is still extracted but may land one column off. A few drags in Excel fix it.
- **Text wrapped inside a cell**: each line may become its own row. Use Excel's filters or a quick formula to merge them back if needed.
- **Scanned PDFs** have no real text, so the tool cannot read them. Run optical character recognition (OCR) first.
- **Headers and footers** from the PDF also end up in the spreadsheet. Simply delete those rows after opening the file.
- **Password-protected PDFs** need to be unlocked and saved without a password first.

## Tips for working with the data afterwards

- Select the whole range and press **Ctrl + T** in Excel to turn it into a table with filters and one-click sorting on every column.
- For multi-page statements, choose the single-sheet option, then use a **PivotTable** to total income and spending by date or description.
- Use Excel's **Text to Columns** if a column combines two values you want to split, such as a date and a reference.
- To send a tidied table to someone as a PDF, use [Excel to PDF](/en/excel-to-pdf/).
- If the document is mostly prose rather than tables, [PDF to Word](/en/pdf-to-word/) is the better fit, and [PDF to text](/en/pdf-to-text/) is fastest when you only need the words.

## Excel or CSV?

Choose **Excel (.xlsx)** if you will open the file in Microsoft Excel, Google Sheets, Numbers or LibreOffice and want to keep several worksheets. Choose **CSV** when you need to import the data into another program, such as accounting software, a database or a mailing tool. The CSV file is saved as UTF-8, so accented characters and symbols stay intact.

## Frequently asked questions

### Is the PDF to Excel converter free?

Yes. You can use it as often as you like, with no account and no watermark in the downloaded spreadsheet.

### Is my bank statement safe?

The PDF is processed in your browser and never sent to any server. When you close the page, the data is gone from memory too.

### Why were some amounts read incorrectly?

A few documents mix number formats, so 1.250 could mean one thousand two hundred and fifty or one point two five. In that case untick **Convert numbers** to keep the original text, then format the column yourself in Excel.

### Can I convert a PDF with many pages?

Yes. The tool reads every page and lets you either split by page or merge everything into one worksheet.

### Can it read password-protected PDFs?

No. Open the PDF with your password, save an unprotected copy and convert that instead.

### Does it work with Google Sheets?

Yes. Upload the .xlsx or .csv file to Google Drive and open it with Google Sheets, or use File, then Import inside an existing sheet.
