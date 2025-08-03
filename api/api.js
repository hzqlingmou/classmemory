// li-auth.worker.js
export default {
  async fetch(request, env) {
    // 处理 OPTIONS 预检请求
    if (request.method === 'OPTIONS') {
      return handleOptions(request);
    }

    // 处理 POST 请求
    if (request.method === 'POST') {
      return handlePost(request, env);
    }

    // 其他方法不允许
    return new Response('Method not allowed', { status: 405 });
  }
}

// 处理 OPTIONS 请求
function handleOptions(request) {
  // 确保包含所有必要的 CORS 头
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400', // 24小时
  };

  return new Response(null, {
    headers: headers
  });
}

// 处理 POST 请求
async function handlePost(request, env) {
  try {
    const data = await request.json();
    if (data.type === 'pwd_verify') {
      const storedHash = await env.AUTH_KV.get('PASSWORD_HASH');

      // 比较哈希值
      if (data.hash === storedHash) {
        // 成功响应
        return new Response(JSON.stringify({ success: true }), {
          status: 200,
          headers: {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*' // 允许所有域
          }
        });
      }

      return new Response('Unauthorized', {
        status: 401,
        headers: {
          'Access-Control-Allow-Origin': '*'
        }
      });
    }
  } catch (err) {
    console.error(err);
    return new Response('Server error', {
      status: 500,
      headers: {
        'Access-Control-Allow-Origin': '*'
      }
    });
  }
}
