/**
 * Enhanced Knowledge Base Module
 * Supports local file uploads and Google Drive integration for RAG context building
 */

import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { AlertCircle, Upload, Cloud, FileText, Trash2, Eye, Search } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { trpc } from '@/lib/trpc';
import { toast } from 'sonner';

interface Document {
  id: number;
  fileName: string;
  fileUrl: string;
  source: string;
  category: string | null;
  description: string | null;
  fileSize: number | null;
  status: string;
  createdAt: Date;
  updatedAt: Date;
  userId: number;
  fileKey: string;
  mimeType: string;
}

export default function KnowledgeBaseEnhanced() {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [categories, setCategories] = useState<string[]>([]);

  // tRPC mutations and queries
  const uploadLocalFile = trpc.knowledgeBase.uploadLocalFile.useMutation();
  const uploadGoogleDriveFile = trpc.knowledgeBase.uploadGoogleDriveFile.useMutation();
  const listDocuments = trpc.knowledgeBase.listDocuments.useQuery({});
  const deleteDocument = trpc.knowledgeBase.deleteDocument.useMutation();
  const getCategories = trpc.knowledgeBase.getCategories.useQuery();
  const searchDocuments = trpc.knowledgeBase.searchDocuments.useQuery(
    { query: searchQuery },
    { enabled: false }
  );
  const getStorageStats = trpc.knowledgeBase.getStorageStats.useQuery();

  // Handle local file upload
  const handleLocalFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    setUploadProgress(0);

    try {
      // Read file as base64
      const reader = new FileReader();
      reader.onprogress = (e) => {
        if (e.lengthComputable) {
          setUploadProgress(Math.round((e.loaded / e.total) * 100));
        }
      };

      reader.onload = async () => {
        const base64Content = (reader.result as string).split(',')[1];

        try {
          await uploadLocalFile.mutateAsync({
            fileName: file.name,
            fileContent: base64Content,
            mimeType: file.type,
            category: 'General',
            description: `Uploaded on ${new Date().toLocaleDateString()}`,
          });

          toast.success(`File ${file.name} uploaded successfully!`);
          setUploadProgress(0);
          // Refresh document list
          listDocuments.refetch();
        } catch (error) {
          toast.error(`Failed to upload file: ${error}`);
        }
      };

      reader.readAsDataURL(file);
    } catch (error) {
      toast.error(`Error reading file: ${error}`);
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  // Handle Google Drive connection (mock implementation)
  const handleGoogleDriveConnect = () => {
    // In production, this would initiate OAuth flow
    toast.info('Google Drive integration requires OAuth setup. Contact admin for configuration.');
  };

  // Handle file deletion
  const handleDeleteDocument = async (documentId: number) => {
    try {
      await deleteDocument.mutateAsync({ documentId });
      toast.success('Document deleted successfully');
      listDocuments.refetch();
    } catch (error) {
      toast.error(`Failed to delete document: ${error}`);
    }
  };

  // Handle search
  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      listDocuments.refetch();
      return;
    }

    try {
      await searchDocuments.refetch();
    } catch (error) {
      toast.error(`Search failed: ${error}`);
    }
  };

  // Format file size
  const formatFileSize = (bytes?: number) => {
    if (!bytes) return 'Unknown';
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(2)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  // Get storage stats
  const storageStats = getStorageStats.data;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Knowledge Base</h1>
        <p className="text-gray-600 mt-2">
          Build your testing knowledge base by uploading documents and connecting cloud storage
        </p>
      </div>

      {/* Storage Stats */}
      {storageStats && (
        <Card>
          <CardHeader>
            <CardTitle>Storage Statistics</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-4 gap-4">
              <div>
                <p className="text-sm text-gray-600">Total Files</p>
                <p className="text-2xl font-bold">{storageStats.totalFiles}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Storage Used</p>
                <p className="text-2xl font-bold">{storageStats.storageUsed} GB</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Local Files</p>
                <p className="text-2xl font-bold">{storageStats.bySource.local}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Google Drive Files</p>
                <p className="text-2xl font-bold">{storageStats.bySource.googleDrive}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Upload Options */}
      <Tabs defaultValue="local" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="local">Local Upload</TabsTrigger>
          <TabsTrigger value="google-drive">Google Drive</TabsTrigger>
        </TabsList>

        {/* Local Upload Tab */}
        <TabsContent value="local" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Upload className="w-5 h-5" />
                Upload Documents
              </CardTitle>
              <CardDescription>Upload documents from your local device</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-gray-400 transition">
                <input
                  ref={fileInputRef}
                  type="file"
                  onChange={handleLocalFileUpload}
                  disabled={isUploading}
                  className="hidden"
                  accept=".pdf,.doc,.docx,.txt,.xlsx,.csv,.json,.xml,.md"
                />
                <div className="space-y-2">
                  <FileText className="w-12 h-12 mx-auto text-gray-400" />
                  <div>
                    <Button
                      onClick={() => fileInputRef.current?.click()}
                      disabled={isUploading}
                      variant="outline"
                    >
                      {isUploading ? 'Uploading...' : 'Choose File'}
                    </Button>
                    <p className="text-sm text-gray-500 mt-2">or drag and drop</p>
                  </div>
                  <p className="text-xs text-gray-400">
                    Supported: PDF, DOC, DOCX, TXT, XLSX, CSV, JSON, XML, MD
                  </p>
                </div>
              </div>

              {uploadProgress > 0 && uploadProgress < 100 && (
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Uploading...</span>
                    <span>{uploadProgress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full transition-all"
                      style={{ width: `${uploadProgress}%` }}
                    />
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Google Drive Tab */}
        <TabsContent value="google-drive" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Cloud className="w-5 h-5" />
                Google Drive Integration
              </CardTitle>
              <CardDescription>Connect your Google Drive to import documents</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Alert>
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>
                  Google Drive integration requires OAuth configuration. Contact your administrator to enable this feature.
                </AlertDescription>
              </Alert>
              <Button onClick={handleGoogleDriveConnect} className="w-full">
                <Cloud className="w-4 h-4 mr-2" />
                Connect Google Drive
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Search and Filter */}
      <Card>
        <CardHeader>
          <CardTitle>Search Documents</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search by name or description..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button onClick={handleSearch}>Search</Button>
          </div>

          {categories.length > 0 && (
            <div className="flex flex-wrap gap-2">
              <Button
                variant={selectedCategory === '' ? 'default' : 'outline'}
                onClick={() => setSelectedCategory('')}
                size="sm"
              >
                All
              </Button>
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? 'default' : 'outline'}
                  onClick={() => setSelectedCategory(category)}
                  size="sm"
                >
                  {category}
                </Button>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Documents List */}
      <Card>
        <CardHeader>
          <CardTitle>Documents</CardTitle>
          <CardDescription>
            {listDocuments.data?.documents.length || 0} documents in your knowledge base
          </CardDescription>
        </CardHeader>
        <CardContent>
          {listDocuments.isLoading ? (
            <div className="text-center py-8">
              <p className="text-gray-500">Loading documents...</p>
            </div>
          ) : listDocuments.data?.documents.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-500">No documents yet. Upload your first document to get started.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {listDocuments.data?.documents.map((doc: any) => (
                <div
                  key={doc.id}
                  className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <FileText className="w-4 h-4 text-gray-400" />
                      <h3 className="font-medium">{doc.fileName}</h3>
                      <Badge variant={doc.source === 'local' ? 'default' : 'secondary'}>
                        {doc.source === 'local' ? 'Local' : 'Google Drive'}
                      </Badge>
                      <Badge
                        variant={
                          doc.status === 'indexed'
                            ? 'default'
                            : doc.status === 'processing'
                              ? 'secondary'
                              : 'destructive'
                        }
                      >
                        {doc.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600 mt-1">{doc.description}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      {formatFileSize(doc.fileSize)} • {new Date(doc.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => window.open(doc.fileUrl, '_blank')}
                    >
                      <Eye className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDeleteDocument(doc.id)}
                    >
                      <Trash2 className="w-4 h-4 text-red-500" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Info Box */}
      <Alert>
        <AlertCircle className="h-4 w-4" />
        <AlertDescription>
          Documents are automatically processed and embedded for semantic search. They will be used to provide context
          for test case generation, script creation, and other testing workflows.
        </AlertDescription>
      </Alert>
    </div>
  );
}
