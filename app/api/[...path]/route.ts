import { NextRequest, NextResponse } from 'next/server';

// Microservice URLs
const AUTH_SERVICE_URL = process.env.AUTH_SERVICE_URL || 'http://localhost:3002';
const CONTENT_SERVICE_URL = process.env.CONTENT_SERVICE_URL || 'http://localhost:3004';
const MEDIA_SERVICE_URL = process.env.MEDIA_SERVICE_URL || 'http://localhost:3010';

// Route mapping - determines which microservice to forward the request to
// Returns [serviceUrl, pathToForward]
function getServiceUrl(path: string): [string, string] {
  // Auth service routes - keep the 'auth/' prefix
  if (path.startsWith('auth/')) {
    return [AUTH_SERVICE_URL, path]; // Keep full path including 'auth/'
  }

  // Media service routes
  if (path.startsWith('media/')) {
    return [MEDIA_SERVICE_URL, path.substring(6)]; // Remove 'media/' prefix
  }

  // Content service routes (default for most routes)
  // Handles: posts, comments, reactions, hope-wall, mood, users
  return [CONTENT_SERVICE_URL, path];
}

async function handler(
  request: NextRequest,
  { params }: { params: { path: string[] } }
) {
  try {
    const path = params.path.join('/');
    const [serviceUrl, forwardPath] = getServiceUrl(path);

    // Build the target URL
    const url = new URL(request.url);
    const targetUrl = `${serviceUrl}/${forwardPath}${url.search}`;
    
    // Get request body if present
    let body = null;
    const contentType = request.headers.get('content-type');

    if (request.method !== 'GET' && request.method !== 'HEAD') {
      // For multipart/form-data, forward the raw body stream
      if (contentType?.includes('multipart/form-data')) {
        body = request.body;
      } else if (contentType?.includes('application/json')) {
        body = await request.json();
      } else {
        body = await request.text();
      }
    }

    // Forward headers (excluding host and connection headers)
    const headers = new Headers();
    request.headers.forEach((value, key) => {
      if (!['host', 'connection'].includes(key.toLowerCase())) {
        headers.set(key, value);
      }
    });

    // Make the request to the microservice
    const response = await fetch(targetUrl, {
      method: request.method,
      headers,
      body: body ? (typeof body === 'string' || body instanceof ReadableStream ? body : JSON.stringify(body)) : undefined,
      duplex: body instanceof ReadableStream ? 'half' : undefined,
    } as RequestInit);
    
    // Get response body
    const responseContentType = response.headers.get('content-type');
    let responseBody;
    
    if (responseContentType?.includes('application/json')) {
      responseBody = await response.json();
    } else if (responseContentType?.includes('text/')) {
      responseBody = await response.text();
    } else {
      responseBody = await response.blob();
    }
    
    // Forward response headers
    const responseHeaders = new Headers();
    response.headers.forEach((value, key) => {
      if (!['content-encoding', 'transfer-encoding'].includes(key.toLowerCase())) {
        responseHeaders.set(key, value);
      }
    });
    
    // Return the response
    return new NextResponse(
      responseBody instanceof Blob ? responseBody : JSON.stringify(responseBody),
      {
        status: response.status,
        statusText: response.statusText,
        headers: responseHeaders,
      }
    );
  } catch (error) {
    console.error('API Proxy Error:', error);
    return NextResponse.json(
      { error: 'Internal proxy error', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}

export const GET = handler;
export const POST = handler;
export const PUT = handler;
export const PATCH = handler;
export const DELETE = handler;
export const OPTIONS = handler;

