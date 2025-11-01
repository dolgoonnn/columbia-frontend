'use client'

import { useState } from 'react'

export default function ApiTestPage() {
  const [result, setResult] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [endpoint, setEndpoint] = useState('/api/wc/products')

  const testEndpoint = async () => {
    try {
      setLoading(true)
      setResult(null)
      
      const response = await fetch(endpoint)
      const data = await response.json()
      
      setResult({
        status: response.status,
        statusText: response.statusText,
        data: data
      })
    } catch (error) {
      setResult({
        error: error instanceof Error ? error.message : 'Тодорхойгүй алдаа'
      })
    } finally {
      setLoading(false)
    }
  }

  const endpoints = [
    { label: 'Бүх бүтээгдэхүүн', value: '/api/wc/products' },
    { label: 'Эхний 5 бүтээгдэхүүн', value: '/api/wc/products?per_page=5' },
    { label: 'Ангилалууд', value: '/api/wc/products/categories' },
    { label: 'Захиалгууд', value: '/api/wc/orders' },
    { label: 'Үйлчлүүлэгчид', value: '/api/wc/customers' },
  ]

  return (
    <div className="min-h-screen p-8">
      <h1 className="text-3xl font-bold mb-8">WooCommerce API Тест</h1>
      
      <div className="max-w-4xl">
        <div className="bg-white p-6 rounded-lg shadow mb-6">
          <h2 className="text-xl font-semibold mb-4">API Endpoint сонгох</h2>
          
          <div className="space-y-2 mb-4">
            {endpoints.map((ep) => (
              <label key={ep.value} className="flex items-center">
                <input
                  type="radio"
                  name="endpoint"
                  value={ep.value}
                  checked={endpoint === ep.value}
                  onChange={(e) => setEndpoint(e.target.value)}
                  className="mr-2"
                />
                <span>{ep.label}</span>
                <span className="ml-2 text-sm text-gray-500">({ep.value})</span>
              </label>
            ))}
          </div>
          
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Эсвэл өөр endpoint оруулах:
            </label>
            <input
              type="text"
              value={endpoint}
              onChange={(e) => setEndpoint(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
              placeholder="/api/wc/products"
            />
          </div>
          
          <button
            onClick={testEndpoint}
            disabled={loading}
            className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? 'Ачаалж байна...' : 'API Тест хийх'}
          </button>
        </div>
        
        {result && (
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-4">Хариу</h2>
            
            {result.error ? (
              <div className="text-red-600">
                <strong>Алдаа:</strong> {result.error}
              </div>
            ) : (
              <div>
                <div className="mb-4">
                  <strong>HTTP Status:</strong> {result.status} {result.statusText}
                </div>
                
                <div>
                  <strong>Өгөгдөл:</strong>
                  <pre className="mt-2 p-4 bg-gray-100 rounded-lg overflow-auto text-sm">
                    {JSON.stringify(result.data, null, 2)}
                  </pre>
                </div>
              </div>
            )}
          </div>
        )}
        
        <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <h3 className="font-semibold text-yellow-800 mb-2">Тайлбар:</h3>
          <ul className="text-sm text-yellow-700 space-y-1">
            <li>• API credentials-уудыг .env.local файлд тохируулна уу</li>
            <li>• Proxy.ts дамжуулан basic authentication автоматаар нэмэгдэнэ</li>
            <li>• /api/wc/* замууд https://columbia.dreamon.mn/wp-json/wc/v3/* руу чиглэгдэнэ</li>
          </ul>
        </div>
      </div>
    </div>
  )
}