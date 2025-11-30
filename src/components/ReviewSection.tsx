import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { CheckCircle, XCircle, MessageSquare, Info } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';
interface ReviewSectionProps {
  formData: Record<string, unknown>;
  isReadOnly: boolean;
  onRemarksChange: (value: string) => void;
  onComplete: (outcome: string) => void;
  className?: string;
}
/**
 * Component for the Review tab - displays input summary and collects reviewer feedback
 */
export function ReviewSection({
  formData,
  isReadOnly,
  onRemarksChange,
  onComplete,
  className
}: ReviewSectionProps) {
  const remarks = (formData.remarks as string) || '';
  const isFormValid = remarks.trim().length > 0;
  return (
    <div className={`space-y-6 ${className || ''}`}>
      {/* Task Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Info className="h-4 w-4" />
            Task Summary
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <span className="font-medium text-muted-foreground">Bucket ID:</span>
              <span className="ml-2">{formData.bucketId || 'N/A'}</span>
            </div>
            <div>
              <span className="font-medium text-muted-foreground">Folder ID:</span>
              <span className="ml-2">{formData.folderId || 'N/A'}</span>
            </div>
            <div>
              <span className="font-medium text-muted-foreground">Entity Name:</span>
              <span className="ml-2">{formData.entityName || 'N/A'}</span>
            </div>
            <div>
              <span className="font-medium text-muted-foreground">Documents:</span>
              <span className="ml-2">
                {[formData.path1, formData.path2, formData.path3]
                  .filter(Boolean)
                  .length} file(s)
              </span>
            </div>
          </div>
          {/* Document paths */}
          <div className="space-y-1">
            <span className="font-medium text-muted-foreground text-sm">Document Paths:</span>
            <div className="space-y-1 text-sm">
              {formData.path1 && (
                <div className="bg-muted/30 p-2 rounded text-xs font-mono">
                  {formData.path1 as string}
                </div>
              )}
              {formData.path2 && (
                <div className="bg-muted/30 p-2 rounded text-xs font-mono">
                  {formData.path2 as string}
                </div>
              )}
              {formData.path3 && (
                <div className="bg-muted/30 p-2 rounded text-xs font-mono">
                  {formData.path3 as string}
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
      {/* Reviewer Input */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageSquare className="h-4 w-4" />
            Your Review
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="remarks" className="text-sm font-medium">
              Remarks *
            </Label>
            <Textarea
              id="remarks"
              placeholder="Enter your review comments and feedback..."
              value={remarks}
              onChange={(e) => onRemarksChange(e.target.value)}
              disabled={isReadOnly}
              className="mt-2 min-h-[120px] resize-none"
            />
            <p className="text-xs text-muted-foreground mt-1">
              Please provide detailed comments about your review decision.
            </p>
          </div>
          {!isFormValid && !isReadOnly && (
            <Alert>
              <AlertDescription>
                Please enter your remarks before submitting a decision.
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>
      {/* Decision Buttons */}
      {!isReadOnly && (
        <Card>
          <CardHeader>
            <CardTitle>Decision</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-3">
              <Button
                onClick={() => onComplete('Approve')}
                disabled={!isFormValid}
                className="flex-1 bg-green-600 hover:bg-green-700 text-white"
              >
                <CheckCircle className="h-4 w-4 mr-2" />
                Approve
              </Button>
              <Button
                onClick={() => onComplete('Reject')}
                disabled={!isFormValid}
                variant="destructive"
                className="flex-1"
              >
                <XCircle className="h-4 w-4 mr-2" />
                Reject
              </Button>
            </div>
            {!isFormValid && (
              <p className="text-sm text-muted-foreground mt-3 text-center">
                Complete your remarks to enable decision buttons
              </p>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}