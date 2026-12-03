import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  ReactNode,
} from 'react';
import { User } from 'firebase/auth';
import {
  initAuth,
  googleSignIn,
  getAccessToken,
  clearAccessToken,
  logout as authLogout,
} from '../services/googleSheetsAuth';
import {
  LinkedSpreadsheet,
  EnquiryPayload,
  AppendEnquiryResult,
  extractSpreadsheetId,
  getSpreadsheetMetadata,
  createEnquiriesSpreadsheet,
  appendEnquiryToSheet,
  SheetsAuthExpiredError,
} from '../services/googleSheetsApi';
import { COMPANY_CONFIG } from '../config/company';

const LINKED_SHEET_STORAGE_KEY = 'digital_global_linked_enquiry_sheet_v1';

interface StoredSheetRef {
  spreadsheetId: string;
  title: string;
  sheetName: string;
  availableSheets: string[];
  spreadsheetUrl: string;
}

interface GoogleSheetsContextValue {
  user: User | null;
  needsAuth: boolean;
  isSigningIn: boolean;
  linkedSheet: LinkedSpreadsheet | null;
  isSheetBusy: boolean;
  authError: string | null;
  signIn: () => Promise<boolean>;
  signOut: () => Promise<void>;
  linkSpreadsheetByInput: (urlOrId: string) => Promise<LinkedSpreadsheet>;
  selectSheetTab: (sheetName: string) => void;
  createNewEnquiriesSheet: (customTitle?: string) => Promise<LinkedSpreadsheet>;
  unlinkSheet: () => void;
  saveEnquiryToLinkedSheet: (enquiry: EnquiryPayload) => Promise<AppendEnquiryResult>;
}

const GoogleSheetsContext = createContext<GoogleSheetsContextValue | null>(null);

function loadStoredSheet(): LinkedSpreadsheet | null {
  try {
    const raw = window.localStorage.getItem(LINKED_SHEET_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as StoredSheetRef;
      if (parsed?.spreadsheetId && parsed?.sheetName) {
        return {
          spreadsheetId: parsed.spreadsheetId,
          title: parsed.title || 'Linked Google Sheet',
          sheetName: parsed.sheetName,
          availableSheets:
            Array.isArray(parsed.availableSheets) && parsed.availableSheets.length > 0
              ? parsed.availableSheets
              : [parsed.sheetName],
          spreadsheetUrl:
            parsed.spreadsheetUrl ||
            `https://docs.google.com/spreadsheets/d/${parsed.spreadsheetId}/edit`,
        };
      }
    }
  } catch {
    // Ignore storage read errors
  }

  const defaultId = COMPANY_CONFIG.googleSheets.defaultSpreadsheetId.trim();
  if (defaultId) {
    const extracted = extractSpreadsheetId(defaultId);
    if (extracted) {
      return {
        spreadsheetId: extracted,
        title: COMPANY_CONFIG.googleSheets.defaultSpreadsheetLabel || 'Digital Global Enquiries Sheet',
        sheetName: '',
        availableSheets: [],
        spreadsheetUrl: `https://docs.google.com/spreadsheets/d/${extracted}/edit`,
      };
    }
  }

  return null;
}

function persistStoredSheet(sheet: LinkedSpreadsheet | null) {
  try {
    if (!sheet) {
      window.localStorage.removeItem(LINKED_SHEET_STORAGE_KEY);
    } else {
      window.localStorage.setItem(LINKED_SHEET_STORAGE_KEY, JSON.stringify(sheet));
    }
  } catch {
    // Ignore storage write errors
  }
}

export function GoogleSheetsProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [needsAuth, setNeedsAuth] = useState<boolean>(true);
  const [isSigningIn, setIsSigningIn] = useState<boolean>(false);
  const [isSheetBusy, setIsSheetBusy] = useState<boolean>(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [linkedSheet, setLinkedSheet] = useState<LinkedSpreadsheet | null>(() => loadStoredSheet());

  const refreshLinkedMetadataIfNeeded = useCallback(
    async (token: string, currentSheet: LinkedSpreadsheet | null) => {
      if (!currentSheet?.spreadsheetId) return;
      try {
        const refreshed = await getSpreadsheetMetadata(
          token,
          currentSheet.spreadsheetId,
          currentSheet.sheetName || undefined
        );
        setLinkedSheet(refreshed);
        persistStoredSheet(refreshed);
      } catch {
        // Keep stored reference; error will surface cleanly if user tries to save
      }
    },
    []
  );

  useEffect(() => {
    const unsubscribe = initAuth(
      (signedInUser, token) => {
        setUser(signedInUser);
        setNeedsAuth(false);
        setAuthError(null);
        refreshLinkedMetadataIfNeeded(token, loadStoredSheet());
      },
      () => {
        setUser(null);
        setNeedsAuth(true);
      }
    );
    return () => unsubscribe();
  }, [refreshLinkedMetadataIfNeeded]);

  const signIn = useCallback(async (): Promise<boolean> => {
    setIsSigningIn(true);
    setAuthError(null);
    try {
      const result = await googleSignIn();
      setUser(result.user);
      setNeedsAuth(false);
      await refreshLinkedMetadataIfNeeded(result.accessToken, linkedSheet);
      return true;
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Unable to sign in with Google. Please try again.';
      setAuthError(message);
      return false;
    } finally {
      setIsSigningIn(false);
    }
  }, [linkedSheet, refreshLinkedMetadataIfNeeded]);

  const signOut = useCallback(async () => {
    await authLogout();
    setUser(null);
    setNeedsAuth(true);
    setAuthError(null);
  }, []);

  const linkSpreadsheetByInput = useCallback(async (urlOrId: string): Promise<LinkedSpreadsheet> => {
    const token = getAccessToken();
    if (!token) {
      setNeedsAuth(true);
      throw new Error('Please sign in with Google first to link your spreadsheet.');
    }

    const spreadsheetId = extractSpreadsheetId(urlOrId);
    if (!spreadsheetId) {
      throw new Error('Please enter a valid Google Sheets URL or Spreadsheet ID.');
    }

    setIsSheetBusy(true);
    try {
      const metadata = await getSpreadsheetMetadata(token, spreadsheetId);
      setLinkedSheet(metadata);
      persistStoredSheet(metadata);
      return metadata;
    } catch (err) {
      if (err instanceof SheetsAuthExpiredError) {
        clearAccessToken();
        setNeedsAuth(true);
      }
      throw err;
    } finally {
      setIsSheetBusy(false);
    }
  }, []);

  const selectSheetTab = useCallback((sheetName: string) => {
    setLinkedSheet((prev) => {
      if (!prev || !prev.availableSheets.includes(sheetName)) return prev;
      const updated = { ...prev, sheetName };
      persistStoredSheet(updated);
      return updated;
    });
  }, []);

  const createNewEnquiriesSheet = useCallback(
    async (customTitle?: string): Promise<LinkedSpreadsheet> => {
      const token = getAccessToken();
      if (!token) {
        setNeedsAuth(true);
        throw new Error('Please sign in with Google first to create a spreadsheet.');
      }

      setIsSheetBusy(true);
      try {
        const created = await createEnquiriesSpreadsheet(
          token,
          customTitle?.trim() || 'Digital Global — Website Enquiries'
        );
        setLinkedSheet(created);
        persistStoredSheet(created);
        return created;
      } catch (err) {
        if (err instanceof SheetsAuthExpiredError) {
          clearAccessToken();
          setNeedsAuth(true);
        }
        throw err;
      } finally {
        setIsSheetBusy(false);
      }
    },
    []
  );

  const unlinkSheet = useCallback(() => {
    setLinkedSheet(null);
    persistStoredSheet(null);
  }, []);

  const saveEnquiryToLinkedSheet = useCallback(
    async (enquiry: EnquiryPayload): Promise<AppendEnquiryResult> => {
      const token = getAccessToken();
      if (!token) {
        setNeedsAuth(true);
        throw new Error('Please sign in with Google to save this enquiry to your Google Sheet.');
      }

      if (!linkedSheet?.spreadsheetId) {
        throw new Error('No Google Sheet is linked yet. Please link or create your Enquiries Sheet first.');
      }

      setIsSheetBusy(true);
      try {
        // Ensure we have an actual discovered tab name (never hardcoded)
        let targetSheet = linkedSheet;
        if (!targetSheet.sheetName) {
          targetSheet = await getSpreadsheetMetadata(token, targetSheet.spreadsheetId);
          setLinkedSheet(targetSheet);
          persistStoredSheet(targetSheet);
        }
        return await appendEnquiryToSheet(token, targetSheet, enquiry);
      } catch (err) {
        if (err instanceof SheetsAuthExpiredError) {
          clearAccessToken();
          setNeedsAuth(true);
        }
        throw err;
      } finally {
        setIsSheetBusy(false);
      }
    },
    [linkedSheet]
  );

  return (
    <GoogleSheetsContext.Provider
      value={{
        user,
        needsAuth,
        isSigningIn,
        linkedSheet,
        isSheetBusy,
        authError,
        signIn,
        signOut,
        linkSpreadsheetByInput,
        selectSheetTab,
        createNewEnquiriesSheet,
        unlinkSheet,
        saveEnquiryToLinkedSheet,
      }}
    >
      {children}
    </GoogleSheetsContext.Provider>
  );
}

export function useGoogleSheets(): GoogleSheetsContextValue {
  const ctx = useContext(GoogleSheetsContext);
  if (!ctx) {
    throw new Error('useGoogleSheets must be used inside GoogleSheetsProvider');
  }
  return ctx;
}
