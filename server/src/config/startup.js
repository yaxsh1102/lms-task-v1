import dotenv from 'dotenv'
import fs from 'fs'

dotenv.config()

const exampleEnv = fs.readFileSync('.env.example').toString()
const requiredEnv = dotenv.parse(exampleEnv)

const missingKeys = Object.keys(requiredEnv).filter((envKey) => process.env[envKey] === undefined)

if (missingKeys.length > 0) {
  console.error(`Missing .env variables: ${missingKeys.join(', ')}`)
  process.exit(1)
}