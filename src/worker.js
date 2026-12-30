export default {
  async fetch(request, env) {
    const url = new URL(request.url)

    // Redirect HTTP to HTTPS
    if (url.protocol === 'http:') {
      url.protocol = 'https:'
      return Response.redirect(url.toString(), 301)
    }

    const res = await env.ASSETS.fetch(request)
    if (res.status === 404) {
      return new Response('Not Found', {
        status: 404,
        headers: {
          'content-type': 'text/plain; charset=utf-8',
          'cache-control': 'public, max-age=300',
          'x-content-type-options': 'nosniff',
        },
      })
    }

    const headers = new Headers(res.headers)
    headers.set('x-content-type-options', 'nosniff')
    return new Response(res.body, {
      status: res.status,
      statusText: res.statusText,
      headers,
    })
  },
}
