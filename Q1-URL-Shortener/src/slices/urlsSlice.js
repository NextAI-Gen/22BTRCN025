import { createSlice, nanoid } from '@reduxjs/toolkit'

const loadState = () => {
  try {
    const s = localStorage.getItem('urlsState')
    return s ? JSON.parse(s) : { items: [] }
  } catch {
    return { items: [] }
  }
}

const saveState = (state) => {
  try {
    localStorage.setItem('urlsState', JSON.stringify(state))
  } catch {}
}

const uniqueCode = (preferred, existingSet) => {
  const isValid = (c) => /^[a-zA-Z0-9]{4,16}$/.test(c)
  if (preferred && isValid(preferred) && !existingSet.has(preferred)) return preferred
  let code = ''
  do {
    code = nanoid(7).replace(/[^a-zA-Z0-9]/g, 'A')
  } while (existingSet.has(code))
  return code
}

const initialState = loadState()

const urlsSlice = createSlice({
  name: 'urls',
  initialState,
  reducers: {
    createMany: {
      reducer(state, action) {
        state.items.push(...action.payload)
        saveState(state)
      },
      prepare(entries) {
        return { payload: entries }
      },
    },
    incrementClick(state, action) {
      const item = state.items.find((i) => i.code === action.payload)
      if (item) {
        item.clicks += 1
        saveState(state)
      }
    },
  },
})

export const { createMany, incrementClick } = urlsSlice.actions

export const createShortUrls = (rows) => (dispatch, getState) => {
  const existing = new Set(getState().urls.items.map((i) => i.code))
  const now = Date.now()
  const payload = rows.map((r) => {
    const code = uniqueCode(r.shortcode, existing)
    existing.add(code)
    const validMinutes = Number.isInteger(r.validity) ? r.validity : 30
    const expiresAt = now + validMinutes * 60 * 1000
    return {
      id: nanoid(),
      code,
      longUrl: r.longUrl,
      createdAt: now,
      expiresAt,
      clicks: 0,
    }
  })
  dispatch(createMany(payload))
  return payload
}

export default urlsSlice.reducer


