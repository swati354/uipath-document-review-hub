/**
 * UiPath Document Review Hub - Main Action Page
 * 
 * A professional Action App for reviewing documents and entity data with
 * structured feedback and approval/rejection outcomes.
 */
import React, { useEffect } from 'react';
import { useActionContext } from '@/hooks/useActionContext';
import { useDocumentContent } from '@/hooks/useDocumentContent';
import { useEntityRecords } from '@/hooks/useEntityRecords';
import { DocumentViewer } from '@/components/DocumentViewer';
import { EntityDataTable } from '@/components/EntityDataTable';
import { ReviewSection } from '@/components/ReviewSection';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { FileText, Database, MessageSquare, AlertCircle, Beaker } from 'lucide-react';
/**
 * Initial data for development/preview mode
 */
const INITIAL_DATA = {
  bucketId: 123456,
  folderId: 789012,
  path1: '/documents/invoice.pdf',
  path2: '/documents/receipt.jpg',
  path3: '/documents/notes.txt',
  entityName: 'ReviewItems',
};
/**
 * Main Action Page Component
 */
export function ActionPage() {
  const {
    taskData,
    formData,
    isReadOnly,
    hasActionCenterData,
    updateField,
    completeTask,
  } = useActionContext({
    initialData: INITIAL_DATA,
  });
  // Extract document paths from form data
  const documentPaths = [
    formData.path1,
    formData.path2,
    formData.path3,
  ].filter(Boolean) as string[];
  // Fetch document content
  const {
    documents,
    loading: documentsLoading,
    error: documentsError,
  } = useDocumentContent({
    bucketId: formData.bucketId as number,
    folderId: formData.folderId as number,
    paths: documentPaths,
    enabled: hasActionCenterData && documentPaths.length > 0,
  });
  // Fetch entity records
  const {
    records,
    loading: entityLoading,
    error: entityError,
    fetchByName,
  } = useEntityRecords();
  // Fetch entity data when Action Center data is available
  useEffect(() => {
    if (hasActionCenterData && formData.entityName) {
      fetchByName(formData.entityName as string);
    }
  }, [hasActionCenterData, formData.entityName, fetchByName]);
  const handleRemarksChange = (value: string) => {
    updateField('remarks', value);
  };
  const handleComplete = (outcome: string) => {
    completeTask(outcome);
  };
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-8 md:py-10 lg:py-12">
          {/* Preview mode indicator */}
          {!hasActionCenterData && (
            <Alert className="mb-6 border-yellow-200 bg-yellow-50 dark:bg-yellow-950 dark:border-yellow-800">
              <Beaker className="h-4 w-4 text-yellow-600" />
              <AlertTitle className="text-yellow-800 dark:text-yellow-200">
                Preview Mode
              </AlertTitle>
              <AlertDescription className="text-yellow-700 dark:text-yellow-300">
                Showing sample data. In Action Center, real task data will be displayed.
              </AlertDescription>
            </Alert>
          )}
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center gap-4 mb-4">
              <div className="h-12 w-12 rounded-lg bg-primary flex items-center justify-center">
                <FileText className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-foreground">
                  Document Review Hub
                </h1>
                <p className="text-muted-foreground">
                  Review documents and entity data to make informed decisions
                </p>
              </div>
            </div>
            {/* Read-only notice */}
            {isReadOnly && (
              <Alert className="border-blue-200 bg-blue-50 dark:bg-blue-950 dark:border-blue-800">
                <AlertCircle className="h-4 w-4 text-blue-600" />
                <AlertTitle className="text-blue-800 dark:text-blue-200">
                  Read Only
                </AlertTitle>
                <AlertDescription className="text-blue-700 dark:text-blue-300">
                  This task has been completed and cannot be modified.
                </AlertDescription>
              </Alert>
            )}
          </div>
          {/* Main Content - Tabbed Interface */}
          <Tabs defaultValue="documents" className="space-y-6">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="documents" className="flex items-center gap-2">
                <FileText className="h-4 w-4" />
                Documents
              </TabsTrigger>
              <TabsTrigger value="entity-data" className="flex items-center gap-2">
                <Database className="h-4 w-4" />
                Entity Data
              </TabsTrigger>
              <TabsTrigger value="review" className="flex items-center gap-2">
                <MessageSquare className="h-4 w-4" />
                Review
              </TabsTrigger>
            </TabsList>
            {/* Documents Tab */}
            <TabsContent value="documents" className="space-y-4">
              {documentsError && (
                <Alert>
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>
                    Failed to load documents: {documentsError}
                  </AlertDescription>
                </Alert>
              )}
              {!hasActionCenterData && (
                <Alert className="border-gray-200 bg-gray-50">
                  <AlertDescription>
                    Document preview will be available when connected to Action Center.
                  </AlertDescription>
                </Alert>
              )}
              {documents.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {documents.map((document, index) => (
                    <DocumentViewer
                      key={document.path || index}
                      document={document}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 text-muted-foreground">
                  <FileText className="h-16 w-16 mx-auto mb-4 opacity-50" />
                  <p className="text-lg font-medium mb-2">No Documents</p>
                  <p>No document paths provided for review</p>
                </div>
              )}
            </TabsContent>
            {/* Entity Data Tab */}
            <TabsContent value="entity-data">
              <EntityDataTable
                records={records}
                loading={entityLoading}
                error={entityError}
                entityName={formData.entityName as string || 'Unknown Entity'}
              />
            </TabsContent>
            {/* Review Tab */}
            <TabsContent value="review">
              <ReviewSection
                formData={formData}
                isReadOnly={isReadOnly}
                onRemarksChange={handleRemarksChange}
                onComplete={handleComplete}
              />
            </TabsContent>
          </Tabs>
          {/* Footer */}
          <div className="mt-12 pt-8 border-t border-border text-center text-sm text-muted-foreground">
            © Powered by UiPath
          </div>
        </div>
      </div>
    </div>
  );
}
export default ActionPage;