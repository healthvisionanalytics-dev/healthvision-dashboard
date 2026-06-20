'use client'

/**
 * Browser-side PDF text extraction + field detection for claim invoices.
 *
 * Real-world note: this reads text-based (digitally generated) PDFs well.
 * Scanned/photographed invoices are images and would need OCR — out of scope
 * for this demo. Extracted values are always shown for user confirmation
 * before they touch a claim; nothing is auto-applied silently.
 */

export interface ExtractedFields {
  rawText: string
  invoiceNumber?: string
  invoiceDate?: string
  grossAmount?: number
  paidAmount?: number
  payer?: string
}

/** Extract all text from a PDF file using pdf.js. */
export async function extractPdfText(dataUrl: string): Promise<string> {
  // Dynamically import so it only loads in the browser when needed.
  const pdfjs = await import('pdfjs-dist')
  // Point the worker at the CDN build that matches the installed version.
  pdfjs.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.mjs`

  const base64 = dataUrl.split(',')[1]
  const bytes = Uint8Array.from(atob(base64), (c) => c.charCodeAt(0))

  const pdf = await pdfjs.getDocument({ data: bytes }).promise
  let text = ''
  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i)
    const content = await page.getTextContent()
    const pageText = content.items
      .map((item) => ('str' in item ? item.str : ''))
      .join(' ')
    text += pageText + '\n'
  }
  return text
}

const KNOWN_PAYERS = ['Daman', 'Bupa Arabia', 'Tawuniya', 'AXA Gulf', 'Self-pay']

/** Parse a number out of a money string like "AED 6,720.00" or "6720". */
function parseMoney(raw: string): number | null {
  const cleaned = raw.replace(/[^0-9.]/g, '')
  if (!cleaned) return null
  const n = Number(cleaned)
  return isNaN(n) ? null : n
}

/** Normalise a found date into yyyy-mm-dd. */
function normaliseDate(raw: string): string | null {
  const s = raw.trim()
  let d = new Date(s)
  if (!isNaN(d.getTime())) return d.toISOString().slice(0, 10)
  const m = s.match(/(\d{1,2})[/\-.](\d{1,2})[/\-.](\d{2,4})/)
  if (m) {
    let [, dd, mm, yy] = m
    if (yy.length === 2) yy = '20' + yy
    d = new Date(Number(yy), Number(mm) - 1, Number(dd))
    if (!isNaN(d.getTime())) return d.toISOString().slice(0, 10)
  }
  return null
}

/**
 * Find claim fields inside raw invoice text using label patterns.
 * Tolerant of different invoice layouts (looks for common label words).
 */
export function detectFields(rawText: string): ExtractedFields {
  const text = rawText.replace(/\s+/g, ' ')
  const result: ExtractedFields = { rawText }

  // Invoice / claim number
  const invMatch = text.match(
    /(?:invoice|claim|inv|bill)\s*(?:no\.?|number|#|id)?\s*[:#]?\s*([A-Z0-9][A-Z0-9\-/]{3,})/i
  )
  if (invMatch) result.invoiceNumber = invMatch[1].trim()

  // Date
  const dateMatch =
    text.match(/(?:invoice\s*date|date|dated|issued)\s*[:#]?\s*([0-9]{1,4}[/\-.][0-9]{1,2}[/\-.][0-9]{1,4})/i) ||
    text.match(/([0-9]{4}-[0-9]{2}-[0-9]{2})/)
  if (dateMatch) {
    const nd = normaliseDate(dateMatch[1])
    if (nd) result.invoiceDate = nd
  }

  // Gross / total amount
  const grossMatch = text.match(
    /(?:total|gross|grand\s*total|amount\s*due|net\s*total|invoice\s*total)\s*(?:amount)?\s*[:#]?\s*(?:AED|SAR|USD)?\s*([0-9][0-9,]*\.?[0-9]*)/i
  )
  if (grossMatch) {
    const n = parseMoney(grossMatch[1])
    if (n !== null) result.grossAmount = n
  }

  // Paid amount
  const paidMatch = text.match(
    /(?:paid|payment\s*received|amount\s*paid|settled)\s*(?:amount)?\s*[:#]?\s*(?:AED|SAR|USD)?\s*([0-9][0-9,]*\.?[0-9]*)/i
  )
  if (paidMatch) {
    const n = parseMoney(paidMatch[1])
    if (n !== null) result.paidAmount = n
  }

  // Payer (match against known list)
  const foundPayer = KNOWN_PAYERS.find((p) =>
    text.toLowerCase().includes(p.toLowerCase())
  )
  if (foundPayer) result.payer = foundPayer

  return result
}
