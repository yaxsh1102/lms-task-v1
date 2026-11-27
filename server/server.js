import './src/config/startup.js'
import chalk from 'chalk'
import cors from 'cors'
import express from 'express'
import  expressRateLimit  from 'express-rate-limit'
import helmet from 'helmet'
import httpStatus from 'http-status'
import morgan from 'morgan'



const api = express()
const rateLimit = expressRateLimit({
  statusCode: httpStatus.TOO_MANY_REQUESTS,
  limit: 40,
  message: 'TOO_MANY_REQUESTS',
  windowMs: 10 * 60 * 1000,
})




  api.use(express.json({ limit: '100kb' }))
  api.use(
    cors({
      allowedHeaders: 'Content-Type, Authorization',
      methods: 'GET, POST, PATCH, OPTIONS',
      origin: process.env.CLIENT_URL,
    }),
  )




  api.use(helmet())
  api.use(morgan('dev'))
  api.use(rateLimit)

  

 

  api.use((_req, res) =>
    res
      .status(httpStatus.NOT_FOUND)
      .json({ error: { code: 'URL_NOT_FOUND', message: 'Route not found' } }),
  )

  const server = api.listen(process.env.PORT, () => {
    const port = server.address().port
    console.log(chalk.cyan.bold('********************************'))
    console.log(chalk.green.bold('   🚀 Server Information 🚀'))
    console.log(chalk.cyan.bold('********************************'))
    console.log(chalk.yellow.bold('Api Name:    Server'))
    console.log(chalk.yellow.bold(`Port:        ${port}`))
    console.log(chalk.cyan.bold('********************************'))
    console.log(chalk.green.bold('🚀 Server is up and running! 🚀'))
    console.log(chalk.cyan.bold('********************************'))
  })

export default api