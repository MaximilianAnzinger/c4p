import { calendarServer } from './http.ts'

calendarServer().listen(Number(process.env.PORT ?? 8080), '0.0.0.0')
