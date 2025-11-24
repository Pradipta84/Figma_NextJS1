const { spawn } = require('child_process')
const os = require('os')

// Get local network IP address (prioritize Ethernet/WiFi)
function getLocalIP() {
  const nets = os.networkInterfaces()
  const preferredInterfaces = ['Ethernet', 'Wi-Fi', 'WiFi', 'WLAN', 'en0', 'eth0']
  
  // First, try preferred interfaces
  for (const preferredName of preferredInterfaces) {
    for (const name of Object.keys(nets)) {
      if (name.toLowerCase().includes(preferredName.toLowerCase())) {
        for (const net of nets[name] || []) {
          if (net.family === 'IPv4' && !net.internal) {
            return net.address
          }
        }
      }
    }
  }
  
  // Fallback: any non-internal IPv4 address
  for (const name of Object.keys(nets)) {
    // Skip virtual adapters on Windows
    if (name.includes('VirtualBox') || name.includes('VMware') || name.includes('Hyper-V')) {
      continue
    }
    for (const net of nets[name] || []) {
      if (net.family === 'IPv4' && !net.internal) {
        return net.address
      }
    }
  }
  
  return 'localhost'
}

const localIP = getLocalIP()
const port = process.env.PORT || 3000

console.log('\n🚀 Starting Next.js development server...\n')
console.log('📍 Server URLs:')
console.log(`   Local:   http://localhost:${port}`)
console.log(`   Network: http://${localIP}:${port}\n`)
console.log('💡 Use the Network URL to access from other devices on your network\n')
console.log('⏳ Waiting for server to start...\n')

// Start Next.js dev server with hostname 0.0.0.0 to listen on all interfaces
const nextProcess = spawn('npx', ['next', 'dev', '--hostname', '0.0.0.0', '--port', port.toString()], {
  stdio: ['inherit', 'pipe', 'pipe'],
  shell: true,
})

// Intercept stdout and replace 0.0.0.0 with actual IP
nextProcess.stdout.on('data', (data) => {
  const output = data.toString()
  // Replace http://0.0.0.0:PORT with http://ACTUAL_IP:PORT
  const corrected = output
    .replace(/http:\/\/0\.0\.0\.0:(\d+)/g, `http://${localIP}:$1`)
    .replace(/http:\/\/0\.0\.0\.0/g, `http://${localIP}`)
    .replace(/Network: http:\/\/0\.0\.0\.0:(\d+)/g, `Network: http://${localIP}:$1`)
  process.stdout.write(corrected)
})

// Intercept stderr and replace 0.0.0.0 with actual IP
nextProcess.stderr.on('data', (data) => {
  const output = data.toString()
  const corrected = output
    .replace(/http:\/\/0\.0\.0\.0:(\d+)/g, `http://${localIP}:$1`)
    .replace(/http:\/\/0\.0\.0\.0/g, `http://${localIP}`)
  process.stderr.write(corrected)
})

nextProcess.on('error', (error) => {
  console.error('❌ Error starting server:', error.message)
  process.exit(1)
})

nextProcess.on('exit', (code) => {
  if (code !== 0 && code !== null) {
    console.error(`\n❌ Server exited with code ${code}`)
    process.exit(code)
  }
})

// Handle graceful shutdown
process.on('SIGINT', () => {
  console.log('\n\n🛑 Shutting down server...')
  nextProcess.kill('SIGINT')
  process.exit(0)
})

process.on('SIGTERM', () => {
  nextProcess.kill('SIGTERM')
  process.exit(0)
})

