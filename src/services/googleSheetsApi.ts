export interface LinkedSpreadsheet {
  spreadsheetId: string;
  title: string;
  sheetName: string;
  availableSheets: string[];
  spreadsheetUrl: string;
}

export interface EnquiryPayload {
  source: 'Contact Page' | 'Product Quote Modal';
  name: string;
  companyName: string;
  email: string;
  phone: string;
  interest: string;
  message: string;
}

export interface AppendEnquiryResult {
  updatedRange: string;
  spreadsheetUrl: string;
  title: string;
  sheetName: string;
}

const SHEETS_API_BASE = 'https://sheets.googleapis.com/v4/spreadsheets';

export const ENQUIRY_HEADERS = [
  'Timestamp (IST)',
  'Source',
  'Full Name',
  'Company Name',
  'Email',
  'Phone Number',
  'Product / Service',
  'Message',
];

export class SheetsAuthExpiredError extends Error {
  constructor() {
    super('Your Google session expired. Please sign in with Google again to save the enquiry.');
    this.name = 'SheetsAuthExpiredError';
  }
}

/**
 * Extracts a Google Spreadsheet ID from either a full Google Sheets URL or a raw ID string.
 */
export function extractSpreadsheetId(input: string): string | null {
  const trimmed = input.trim();
  if (!trimmed) return null;

  const urlMatch = trimmed.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
  if (urlMatch?.[1]) {
    return urlMatch[1];
  }

  // Raw spreadsheet IDs are typically alphanumeric with hyphens/underscores (20+ chars)
  if (/^[a-zA-Z0-9-_]{15,}$/.test(trimmed)) {
    return trimmed;
  }

  return null;
}

function escapeSheetName(sheetName: string): string {
  return `'${sheetName.replace(/'/g, "''")}'`;
}

async function handleApiError(res: Response): Promise<never> {
  if (res.status === 401) {
    throw new SheetsAuthExpiredError();
  }
  let message = `Google Sheets request failed (${res.status}).`;
  try {
    const body = await res.json();
    if (body?.error?.message) {
      message = body.error.message;
    }
  } catch {
    // Fallback to status message
  }
  throw new Error(message);
}

/**
 * Fetches spreadsheet metadata (title + actual sheet tab names — never hardcodes "Sheet1").
 */
export async function getSpreadsheetMetadata(
  accessToken: string,
  spreadsheetId: string,
  preferredSheetName?: string
): Promise<LinkedSpreadsheet> {
  const fields = encodeURIComponent('spreadsheetId,spreadsheetUrl,properties.title,sheets.properties.title');
  const res = await fetch(`${SHEETS_API_BASE}/${encodeURIComponent(spreadsheetId)}?fields=${fields}`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  if (!res.ok) {
    await handleApiError(res);
  }

  const data = await res.json();
  const sheetsList: string[] = Array.isArray(data.sheets)
    ? data.sheets
        .map((s: { properties?: { title?: string } }) => s.properties?.title)
        .filter((t: unknown): t is string => typeof t === 'string' && t.length > 0)
    : [];

  if (sheetsList.length === 0) {
    throw new Error('This spreadsheet does not contain any accessible sheet tabs.');
  }

  const selectedSheetName =
    preferredSheetName && sheetsList.includes(preferredSheetName)
      ? preferredSheetName
      : sheetsList[0];

  return {
    spreadsheetId: data.spreadsheetId || spreadsheetId,
    title: data.properties?.title || 'Untitled Spreadsheet',
    sheetName: selectedSheetName,
    availableSheets: sheetsList,
    spreadsheetUrl:
      data.spreadsheetUrl ||
      `https://docs.google.com/spreadsheets/d/${encodeURIComponent(spreadsheetId)}/edit`,
  };
}

/**
 * Creates a brand-new spreadsheet dedicated to Digital Global enquiries and writes header columns.
 */
export async function createEnquiriesSpreadsheet(
  accessToken: string,
  title = 'Digital Global — Website Enquiries'
): Promise<LinkedSpreadsheet> {
  const sheetTabName = 'Enquiries';

  const createRes = await fetch(SHEETS_API_BASE, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      properties: { title },
      sheets: [
        {
          properties: {
            title: sheetTabName,
            gridProperties: {
              frozenRowCount: 1,
            },
          },
        },
      ],
    }),
  });

  if (!createRes.ok) {
    await handleApiError(createRes);
  }

  const created = await createRes.json();
  const spreadsheetId: string = created.spreadsheetId;
  const spreadsheetUrl: string =
    created.spreadsheetUrl ||
    `https://docs.google.com/spreadsheets/d/${encodeURIComponent(spreadsheetId)}/edit`;

  // Populate header row in the newly created Enquiries tab
  const headerRange = `${escapeSheetName(sheetTabName)}!A1:H1`;
  const headerRes = await fetch(
    `${SHEETS_API_BASE}/${encodeURIComponent(spreadsheetId)}/values/${encodeURIComponent(
      headerRange
    )}?valueInputOption=USER_ENTERED`,
    {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        values: [ENQUIRY_HEADERS],
      }),
    }
  );

  if (!headerRes.ok) {
    await handleApiError(headerRes);
  }

  return {
    spreadsheetId,
    title: created.properties?.title || title,
    sheetName: sheetTabName,
    availableSheets: [sheetTabName],
    spreadsheetUrl,
  };
}

/**
 * Appends a single enquiry row into the linked spreadsheet tab.
 * If row 1 is currently blank, automatically writes ENQUIRY_HEADERS first.
 */
export async function appendEnquiryToSheet(
  accessToken: string,
  sheet: LinkedSpreadsheet,
  enquiry: EnquiryPayload
): Promise<AppendEnquiryResult> {
  const escapedTab = escapeSheetName(sheet.sheetName);

  // Check if row 1 already has headers
  const checkRange = `${escapedTab}!A1:H1`;
  const checkRes = await fetch(
    `${SHEETS_API_BASE}/${encodeURIComponent(sheet.spreadsheetId)}/values/${encodeURIComponent(
      checkRange
    )}`,
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    }
  );

  if (!checkRes.ok) {
    await handleApiError(checkRes);
  }

  const checkData = await checkRes.json();
  const hasHeaderRow =
    Array.isArray(checkData.values) &&
    checkData.values.length > 0 &&
    checkData.values[0].some((cell: unknown) => String(cell ?? '').trim().length > 0);

  const timestamp = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: 'short',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  }).format(new Date());

  const rowValues = [
    timestamp,
    enquiry.source,
    enquiry.name.trim(),
    enquiry.companyName.trim() || '—',
    enquiry.email.trim(),
    enquiry.phone.trim(),
    enquiry.interest.trim(),
    enquiry.message.trim(),
  ];

  const rowsToAppend = hasHeaderRow ? [rowValues] : [ENQUIRY_HEADERS, rowValues];
  const appendRange = `${escapedTab}!A:H`;

  const appendRes = await fetch(
    `${SHEETS_API_BASE}/${encodeURIComponent(sheet.spreadsheetId)}/values/${encodeURIComponent(
      appendRange
    )}:append?valueInputOption=USER_ENTERED&insertDataOption=INSERT_ROWS`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        values: rowsToAppend,
      }),
    }
  );

  if (!appendRes.ok) {
    await handleApiError(appendRes);
  }

  const result = await appendRes.json();
  return {
    updatedRange: result?.updates?.updatedRange || `${sheet.sheetName}`,
    spreadsheetUrl: sheet.spreadsheetUrl,
    title: sheet.title,
    sheetName: sheet.sheetName,
  };
}
