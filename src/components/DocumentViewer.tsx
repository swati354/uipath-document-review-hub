import React, { useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { FileText, Image, FileX, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Document, Page, pdfjs } from 'react-pdf';
import type { DocumentContent } from '@/hooks/useDocumentContent';
// Configure PDF.js worker - CRITICAL for PDF rendering
pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;
interface DocumentViewerProps {
  document: DocumentContent;
  className?: string;
}
/**
 * Component to intelligently render documents based on content type
 * Supports images, PDFs (via react-pdf), text files, and unknown types
 */
export function DocumentViewer({ document, className }: DocumentViewerProps) {
  const { path, url, contentType, loading, error, textContent } = document;
  const fileName = path.split('/').pop() || path;
  // Cleanup object URL on unmount to prevent memory leaks
  useEffect(() => {
    return () => {
      if (url) {
        URL.revokeObjectURL(url);
      }
    };
  }, [url]);
  const getIcon = () => {
    switch (contentType) {
      case 'image':
        return <Image className="h-4 w-4" />;
      case 'pdf':
        return <FileText className="h-4 w-4" />;
      case 'text':
        return <FileText className="h-4 w-4" />;
      default:
        return <FileX className="h-4 w-4" />;
    }
  };
  const renderContent = () => {
    if (loading) {
      return (
        <div className="flex items-center justify-center h-64 text-muted-foreground">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-2"></div>
            <p className="text-sm">Loading document...</p>
          </div>
        </div>
      );
    }
    if (error || !url) {
      return (
        <Alert className="m-4">
          <FileX className="h-4 w-4" />
          <AlertDescription>
            {error || 'Failed to load document'}
          </AlertDescription>
        </Alert>
      );
    }
    switch (contentType) {
      case 'image':
        return (
          <div className="p-4">
            <img
              src={url}
              alt={fileName}
              className="max-w-full h-auto rounded border"
              style={{ maxHeight: '500px' }}
            />
          </div>
        );
      case 'pdf':
        return (
          <div className="p-4">
            <div className="border rounded-md bg-background">
              <Document
                file={url}
                loading={
                  <div className="flex items-center justify-center h-64 text-muted-foreground">
                    <div className="text-center">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-2"></div>
                      <p className="text-sm">Loading PDF...</p>
                    </div>
                  </div>
                }
                error={
                  <div className="text-center p-8">
                    <FileText className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                    <p className="text-muted-foreground mb-4">
                      Failed to load PDF
                    </p>
                    <Button asChild variant="outline">
                      <a href={url} download={fileName}>
                        <Download className="h-4 w-4 mr-2" />
                        Download PDF
                      </a>
                    </Button>
                  </div>
                }
              >
                <Page
                  pageNumber={1}
                  width={Math.min(600, window.innerWidth - 100)}
                  renderTextLayer={false}
                  renderAnnotationLayer={false}
                />
              </Document>
            </div>
          </div>
        );
      case 'text':
        return (
          <div className="p-4">
            <pre className="whitespace-pre-wrap text-sm bg-muted p-4 rounded border max-h-96 overflow-auto">
              {textContent || 'No content available'}
            </pre>
          </div>
        );
      default:
        return (
          <div className="text-center p-8">
            <FileX className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            <p className="text-muted-foreground mb-4">
              Preview not available for this file type
            </p>
            <Button asChild variant="outline">
              <a href={url} download={fileName}>
                <Download className="h-4 w-4 mr-2" />
                Download File
              </a>
            </Button>
          </div>
        );
    }
  };
  return (
    <Card className={className}>
      <CardHeader className="pb-3">
        <CardTitle className="text-sm flex items-center gap-2">
          {getIcon()}
          <span className="truncate" title={fileName}>
            {fileName}
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="border rounded-md bg-background min-h-[200px] max-h-[600px] overflow-auto">
          {renderContent()}
        </div>
      </CardContent>
    </Card>
  );
}