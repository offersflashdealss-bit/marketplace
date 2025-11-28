'use client'

import { useState } from 'react'

export default function AdminPage() {
  const [convexSiteUrl] = useState('https://modest-sparrow-2.convex.site')
  const [adminSecret, setAdminSecret] = useState('')
  const [uploadedUrls, setUploadedUrls] = useState<string[]>([])

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-8 text-gray-800">Admin Panel - Image Upload</h1>
      
      <div className="max-w-4xl">
        {/* Instructions Card */}
        <div className="bg-white p-6 rounded-lg shadow mb-8">
          <h2 className="text-xl font-semibold mb-4 text-gray-800">How to Upload Images Securely</h2>
          
          <div className="space-y-4">
            <div className="bg-blue-50 p-4 rounded-md">
              <h3 className="font-semibold text-blue-800 mb-2">Step 1: Set Admin Secret</h3>
              <p className="text-blue-700 text-sm mb-2">In PowerShell, run:</p>
              <code className="bg-blue-100 px-2 py-1 rounded text-sm">
                $env:CONVEX_ADMIN_SECRET = "your-secure-key-2024"
              </code>
            </div>
            
            <div className="bg-green-50 p-4 rounded-md">
              <h3 className="font-semibold text-green-800 mb-2">Step 2: Access Convex Dashboard</h3>
              <p className="text-green-700 text-sm mb-2">Go to:</p>
              <a 
                href="https://dashboard.convex.dev/d/modest-sparrow-2" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-blue-600 hover:text-blue-800 underline text-sm"
              >
                https://dashboard.convex.dev/d/modest-sparrow-2
              </a>
            </div>
            
            <div className="bg-purple-50 p-4 rounded-md">
              <h3 className="font-semibold text-purple-800 mb-2">Step 3: Upload Process</h3>
              <ol className="list-decimal list-inside space-y-1 text-purple-700 text-sm">
                <li>Go to Functions tab in Convex Dashboard</li>
                <li>Call <code className="bg-purple-100 px-1 rounded">images:generateUploadUrl</code></li>
                <li>Provide your admin secret as argument</li>
                <li>Use the returned URL to upload your image</li>
                <li>Call <code className="bg-purple-100 px-1 rounded">images:uploadAndGetImageUrl</code> to get permanent URL</li>
              </ol>
            </div>
          </div>
        </div>

        {/* Current Status */}
        <div className="bg-white p-6 rounded-lg shadow mb-8">
          <h2 className="text-xl font-semibold mb-4 text-gray-800">System Status</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-gray-50 p-4 rounded-md">
              <h3 className="font-medium text-gray-700 mb-2">Convex Deployment</h3>
              <p className="text-sm text-gray-600">URL: {convexSiteUrl}</p>
              <div className="mt-2">
                <span className="inline-block bg-green-100 text-green-800 text-xs px-2 py-1 rounded">
                  ✅ Active
                </span>
              </div>
            </div>
            
            <div className="bg-gray-50 p-4 rounded-md">
              <h3 className="font-medium text-gray-700 mb-2">Image Functions</h3>
              <div className="space-y-1 text-sm">
                <div className="text-gray-600">• generateUploadUrl</div>
                <div className="text-gray-600">• uploadAndGetImageUrl</div>
                <div className="text-gray-600">• addImageToProduct</div>
              </div>
            </div>
          </div>
        </div>

        {/* Example Usage */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4 text-gray-800">Example: Upload via cURL</h2>
          
          <div className="space-y-4">
            <div>
              <h3 className="font-medium text-gray-700 mb-2">1. Generate Upload URL</h3>
              <pre className="bg-gray-100 p-3 rounded text-sm overflow-x-auto">
{`curl -X POST "${convexSiteUrl}/api/mutations" \\
  -H "Content-Type: application/json" \\
  -d '{
    "path": "images:generateUploadUrl",
    "args": {"adminSecret": "your-secure-key-2024"}
  }'`}
              </pre>
            </div>
            
            <div>
              <h3 className="font-medium text-gray-700 mb-2">2. Upload Image</h3>
              <pre className="bg-gray-100 p-3 rounded text-sm overflow-x-auto">
{`curl -X POST "UPLOAD_URL_FROM_STEP_1" \\
  -H "Content-Type: image/jpeg" \\
  --data-binary @your-image.jpg`}
              </pre>
            </div>
            
            <div>
              <h3 className="font-medium text-gray-700 mb-2">3. Get Permanent URL</h3>
              <pre className="bg-gray-100 p-3 rounded text-sm overflow-x-auto">
{`curl -X POST "${convexSiteUrl}/api/mutations" \\
  -H "Content-Type: application/json" \\
  -d '{
    "path": "images:uploadAndGetImageUrl",
    "args": {
      "storageId": "STORAGE_ID_FROM_STEP_2",
      "adminSecret": "your-secure-key-2024"
    }
  }'`}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}