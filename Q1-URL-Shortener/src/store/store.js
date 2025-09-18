import { configureStore } from '@reduxjs/toolkit'
import urlsReducer from '../slices/urlsSlice.js'
import clicksReducer from '../slices/clicksSlice.js'
import { loggingMiddleware } from '../utils/loggingMiddleware.js'

export const store = configureStore({
  reducer: {
    urls: urlsReducer,
    clicks: clicksReducer,
  },
  middleware: (getDefault) => getDefault().concat(loggingMiddleware),
})


