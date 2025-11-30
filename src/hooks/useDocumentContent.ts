import { useState, useCallback, useEffect, useRef } from 'react';
import { useBucketFile } from './useBucketFile';
import { getContentType } from '@/lib/formatters';
export interface DocumentContent {
  path: string;
  url: string | null;
  contentType: 'image' | 'pdf' | 'text' | 'unknown';
  loading: boolean;
  error: string | null;
  textContent?: string;
}
export interface UseDocumentContentOptions {
  bucketId: number;
  folderId: number;
  paths: string[];
  enabled?: boolean;
}
export interface UseDocumentContentReturn {
  documents: DocumentContent[];
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}
/**
 * Hook to fetch content for multiple document paths concurrently
 * Handles content type detection and provides structured document objects
 */
export function useDocumentContent(options: UseDocumentContentOptions): UseDocumentContentReturn {
  const { bucketId, folderId, paths, enabled = true } = options;
  const { fetchFileContent } = useBucketFile();
  const [documents, setDocuments] = useState<DocumentContent[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // Track URLs for cleanup
  const urlsRef = useRef<string[]>([]);
  const fetchDocuments = useCallback(async () => {
    if (!enabled || !bucketId || !folderId || !paths.length) {
      return;
    }
    setLoading(true);
    setError(null);
    // Cleanup previous URLs
    urlsRef.current.forEach(url => URL.revokeObjectURL(url));
    urlsRef.current = [];
    try {
      // Initialize documents array
      const initialDocs: DocumentContent[] = paths.map(path => ({
        path,
        url: null,
        contentType: getContentType(path),
        loading: true,
        error: null,
      }));
      setDocuments(initialDocs);
      // Fetch each document
      const fetchPromises = paths.map(async (path, index) => {
        try {
          const blob = await fetchFileContent({
            bucketId,
            folderId,
            path,
            expiryInMinutes: 60,
          });
          if (blob) {
            const url = URL.createObjectURL(blob);
            urlsRef.current.push(url); // Track for cleanup
            const contentType = getContentType(path, blob.type);
            let textContent: string | undefined;
            if (contentType === 'text') {
              textContent = await blob.text();
            }
            return {
              path,
              url,
              contentType,
              loading: false,
              error: null,
              textContent,
            };
          } else {
            return {
              path,
              url: null,
              contentType: getContentType(path),
              loading: false,
              error: 'Failed to fetch document',
            };
          }
        } catch (err) {
          return {
            path,
            url: null,
            contentType: getContentType(path),
            loading: false,
            error: err instanceof Error ? err.message : 'Unknown error',
          };
        }
      });
      const results = await Promise.all(fetchPromises);
      setDocuments(results);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch documents');
      setDocuments(paths.map(path => ({
        path,
        url: null,
        contentType: getContentType(path),
        loading: false,
        error: 'Failed to fetch',
      })));
    } finally {
      setLoading(false);
    }
  }, [bucketId, folderId, paths, enabled, fetchFileContent]);
  useEffect(() => {
    fetchDocuments();
  }, [fetchDocuments]);
  // Cleanup URLs on unmount
  useEffect(() => {
    return () => {
      urlsRef.current.forEach(url => URL.revokeObjectURL(url));
      urlsRef.current = [];
    };
  }, []);
  return {
    documents,
    loading,
    error,
    refetch: fetchDocuments,
  };
}