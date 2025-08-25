const http = require('http');

function makeRequest(options, data = null) {
  return new Promise((resolve, reject) => {
    const req = http.request(options, (res) => {
      let body = '';
      res.on('data', (chunk) => {
        body += chunk;
      });
      res.on('end', () => {
        try {
          const parsed = JSON.parse(body);
          resolve({ status: res.statusCode, data: parsed });
        } catch (e) {
          resolve({ status: res.statusCode, data: body });
        }
      });
    });

    req.on('error', reject);

    if (data) {
      req.write(JSON.stringify(data));
    }

    req.end();
  });
}

async function testAuth() {
  console.log('🔍 Testing Store Rating Platform Authentication...\n');

  // Test 1: Health check
  console.log('1. Testing backend health...');
  try {
    const healthResponse = await makeRequest({
      hostname: 'localhost',
      port: 5000,
      path: '/health',
      method: 'GET'
    });
    console.log('✅ Backend is running:', healthResponse.data.status);
  } catch (error) {
    console.log('❌ Backend health check failed:', error.message);
    return;
  }

  // Test 2: Login with admin credentials
  console.log('\n2. Testing admin login...');
  try {
    const loginResponse = await makeRequest({
      hostname: 'localhost',
      port: 5000,
      path: '/api/auth/login',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      }
    }, {
      email: 'admin@storerating.com',
      password: 'Password123!'
    });

    console.log('Login response status:', loginResponse.status);
    console.log('Login response data:', JSON.stringify(loginResponse.data, null, 2));

    if (loginResponse.data.success && loginResponse.data.data) {
      console.log('✅ Admin login successful!');
      console.log('User:', loginResponse.data.data.user.name);
      console.log('Role:', loginResponse.data.data.user.role);
      console.log('Token received:', !!loginResponse.data.data.token);
    } else {
      console.log('❌ Login failed:', loginResponse.data.message);
    }
  } catch (error) {
    console.log('❌ Login request failed:', error.message);
  }

  // Test 3: Login with user credentials
  console.log('\n3. Testing user login...');
  try {
    const userLoginResponse = await makeRequest({
      hostname: 'localhost',
      port: 5000,
      path: '/api/auth/login',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      }
    }, {
      email: 'john@example.com',
      password: 'Password123!'
    });

    if (userLoginResponse.data.success && userLoginResponse.data.data) {
      console.log('✅ User login successful!');
      console.log('User:', userLoginResponse.data.data.user.name);
      console.log('Role:', userLoginResponse.data.data.user.role);
    } else {
      console.log('❌ User login failed:', userLoginResponse.data.message);
    }
  } catch (error) {
    console.log('❌ User login request failed:', error.message);
  }

  // Test 4: Login with store owner credentials
  console.log('\n4. Testing store owner login...');
  try {
    const ownerLoginResponse = await makeRequest({
      hostname: 'localhost',
      port: 5000,
      path: '/api/auth/login',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      }
    }, {
      email: 'alice@storeowner.com',
      password: 'Password123!'
    });

    if (ownerLoginResponse.data.success && ownerLoginResponse.data.data) {
      console.log('✅ Store owner login successful!');
      console.log('User:', ownerLoginResponse.data.data.user.name);
      console.log('Role:', ownerLoginResponse.data.data.user.role);
    } else {
      console.log('❌ Store owner login failed:', ownerLoginResponse.data.message);
    }
  } catch (error) {
    console.log('❌ Store owner login request failed:', error.message);
  }

  console.log('\n✨ Authentication test completed!');
  console.log('\n📝 Next steps:');
  console.log('1. Start frontend: cd frontend && npm start');
  console.log('2. Visit: http://localhost:3000');
  console.log('3. Try logging in with any of the demo credentials');
}

testAuth();
