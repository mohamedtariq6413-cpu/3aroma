#!/usr/bin/env node
/**
 * Run: node scripts/seed.js
 * Seeds the mission database with all default missions.
 */

const https = require('http')

const options = {
  hostname: 'localhost',
  port: 5000,
  path: '/api/missions/seed',
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
}

const req = https.request(options, (res) => {
  let data = ''
  res.on('data', chunk => data += chunk)
  res.on('end', () => {
    const parsed = JSON.parse(data)
    console.log('✅ Seed result:', parsed.message)
    process.exit(0)
  })
})

req.on('error', (e) => {
  console.error('❌ Seed failed:', e.message)
  console.log('Make sure the server is running on port 5000 first!')
  process.exit(1)
})

req.end()
