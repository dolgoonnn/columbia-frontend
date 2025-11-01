// API route жишээ - external API-г proxy хийх
export async function GET() {
  // Энэ API нь /api/external/* замаар дамжин external сервер рүү чиглэгдэнэ
  return Response.json({ message: 'This will be handled by proxy.ts' })
}