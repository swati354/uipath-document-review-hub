# UiPath Document Review Hub

A professional, enterprise-grade Action App designed to streamline human-in-the-loop document and data review processes within UiPath automation workflows. This application provides a consolidated interface for reviewers to efficiently examine various types of documents stored in UiPath Storage Buckets, analyze structured data from UiPath Data Fabric entities, and provide comprehensive feedback alongside approval or rejection decisions.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/swati354/uipath-document-review-hub)

## Features

- **Tab-based Interface**: Clean, professional tabbed navigation organizing content into Documents, Entity Data, and Review sections
- **Document Viewer**: Preview and interact with multiple documents (images, PDFs, text files) from UiPath Storage Buckets with intelligent content type detection
- **Entity Data Explorer**: Display structured data records from UiPath Data Fabric entities in professional, information-dense tables
- **Review Section**: Dedicated area for reviewer interaction with text input for remarks and approve/reject outcome buttons
- **Action Center Integration**: Seamless integration with UiPath Action Center using the TaskEventsService for real-time communication
- **Enterprise Design**: Professional, corporate aesthetic with neutral color palette and conservative typography

## Technology Stack

- **Frontend**: React 18, TypeScript, Vite
- **UI Framework**: ShadCN UI, Tailwind CSS
- **UiPath Integration**: uipath-sdk, @tanstack/react-query
- **Icons**: Lucide React
- **Document Handling**: react-pdf, date-fns
- **Deployment**: Cloudflare Pages

## Prerequisites

- [Bun](https://bun.sh/) (latest version)
- UiPath Orchestrator access with appropriate permissions
- UiPath Action Center environment

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd uipath-document-review-hub
```

2. Install dependencies:
```bash
bun install
```

3. Configure environment variables:
```bash
cp .env.example .env
```

Edit `.env` with your UiPath credentials:
```env
VITE_UIPATH_BASE_URL=https://your-orchestrator-url.com
VITE_UIPATH_ORG_NAME=your-org-name
VITE_UIPATH_TENANT_NAME=your-tenant-name
VITE_UIPATH_ACCESS_TOKEN=your-access-token
```

## Development

Start the development server:
```bash
bun run dev
```

The application will be available at `http://localhost:3000`.

### Action Schema Configuration

The application uses an `action-schema.json` file to define the data contract with UiPath Action Center. The schema includes:

- **Inputs**: `bucketId`, `folderId`, `path1`, `path2`, `path3`, `entityName`
- **Outputs**: `remarks`
- **Outcomes**: `Approve`, `Reject`

### Project Structure

```
src/
├── components/
│   ├── action/          # Pre-built Action Center components
│   ├── ui/              # ShadCN UI components
│   └── layout/          # Layout components
├── hooks/
│   ├── useActionContext.ts    # Action Center integration
│   ├── useBucketFile.ts       # UiPath Storage Bucket operations
│   └── useEntityRecords.ts    # UiPath Data Fabric operations
├── lib/
│   └── uipath.ts        # UiPath SDK configuration
├── pages/
│   └── ActionPage.tsx   # Main action page
└── types/
    └── action-schema.ts # Type definitions
```

## Usage

### Local Development

The application renders immediately with mock data for local testing. When deployed to Action Center, it automatically receives real task data.

### Document Review Workflow

1. **Documents Tab**: Review up to three documents from the specified UiPath Storage Bucket
2. **Entity Data Tab**: Examine structured data records from the UiPath Data Fabric entity
3. **Review Tab**: Enter remarks and select an outcome (Approve/Reject)

### Integration with UiPath

The application integrates with UiPath workflows through:

- **Input Parameters**: Bucket ID, Folder ID, document paths, entity name
- **Output Parameters**: Reviewer remarks
- **Outcomes**: Approve or Reject decisions

## Building for Production

Build the application:
```bash
bun run build
```

Preview the production build:
```bash
bun run preview
```

## Deployment

### Cloudflare Pages

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/swati354/uipath-document-review-hub)

This application is configured for deployment on Cloudflare Pages:

1. **Automatic Deployment**: Use the deploy button above for one-click deployment
2. **Manual Deployment**: 
   ```bash
   bun run build
   # Deploy the `dist` folder to Cloudflare Pages
   ```

### Environment Variables

Configure the following environment variables in your Cloudflare Pages dashboard:

- `VITE_UIPATH_BASE_URL`
- `VITE_UIPATH_ORG_NAME`
- `VITE_UIPATH_TENANT_NAME`
- `VITE_UIPATH_ACCESS_TOKEN`

### UiPath Action Center

1. Upload the built application to your UiPath Action Center
2. Configure the action with the appropriate input/output schema
3. Integrate with your automation workflows

## API Integration

### UiPath SDK Hooks

The application uses custom hooks for UiPath integration:

- `useActionContext`: Manages Action Center communication and form state
- `useBucketFile`: Handles document retrieval from Storage Buckets
- `useEntityRecords`: Fetches data from Data Fabric entities

### Document Types Supported

- **Images**: JPG, PNG, GIF, WebP, SVG, BMP
- **PDFs**: Rendered using react-pdf library
- **Text Files**: TXT, MD, JSON, XML, CSV, LOG

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-feature`
3. Commit changes: `git commit -am 'Add new feature'`
4. Push to branch: `git push origin feature/new-feature`
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support and questions:

- Check the UiPath documentation for Action Center integration
- Review the UiPath SDK documentation for API usage
- Open an issue in this repository for bug reports or feature requests