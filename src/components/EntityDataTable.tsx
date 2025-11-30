import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Database, AlertCircle } from 'lucide-react';
import { formatCellValue, formatColumnName } from '@/lib/formatters';
import type { EntityRecord } from 'uipath-sdk';
interface EntityDataTableProps {
  records: EntityRecord[];
  loading: boolean;
  error: string | null;
  entityName: string;
  className?: string;
}
/**
 * Component to display entity records in a professional table format
 * Dynamically generates columns and formats values for readability
 */
export function EntityDataTable({ 
  records, 
  loading, 
  error, 
  entityName,
  className 
}: EntityDataTableProps) {
  if (loading) {
    return (
      <Card className={className}>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Database className="h-4 w-4" />
            Entity Data: {entityName}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center h-32 text-muted-foreground">
            <div className="text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-2"></div>
              <p className="text-sm">Loading entity records...</p>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }
  if (error) {
    return (
      <Card className={className}>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Database className="h-4 w-4" />
            Entity Data: {entityName}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Alert>
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              Failed to load entity records: {error}
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    );
  }
  if (!records.length) {
    return (
      <Card className={className}>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Database className="h-4 w-4" />
            Entity Data: {entityName}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-muted-foreground">
            <Database className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>No records found for entity "{entityName}"</p>
          </div>
        </CardContent>
      </Card>
    );
  }
  // Get column names from the first record, excluding 'id'
  const columns = Object.keys(records[0]).filter(key => key !== 'id');
  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Database className="h-4 w-4" />
          Entity Data: {entityName}
        </CardTitle>
        <p className="text-sm text-muted-foreground mt-1">
          {records.length} record{records.length !== 1 ? 's' : ''} found
        </p>
      </CardHeader>
      <CardContent>
        <div className="border rounded-md overflow-auto max-h-96">
          <table className="w-full text-sm">
            <thead className="bg-muted/50">
              <tr>
                {columns.map(column => (
                  <th
                    key={column}
                    className="text-left p-3 font-medium text-muted-foreground border-b"
                  >
                    {formatColumnName(column)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {records.map((record, index) => (
                <tr
                  key={record.id || index}
                  className="hover:bg-muted/30 transition-colors"
                >
                  {columns.map(column => (
                    <td
                      key={column}
                      className="p-3 border-b border-border/50"
                    >
                      {formatCellValue(record[column])}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}