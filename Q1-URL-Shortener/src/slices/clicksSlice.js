import { createSlice, nanoid } from '@reduxjs/toolkit'

const load = () => {
  try {
    const s = localStorage.getItem('clicksState')
    return s ? JSON.parse(s) : { events: [] }
  } catch {
    return { events: [] }
  }
}

const save = (state) => {
  try {
    localStorage.setItem('clicksState', JSON.stringify(state))
  } catch {}
}

const clicksSlice = createSlice({
  name: 'clicks',
  initialState: load(),
  reducers: {
    recordClick(state, action) {
      state.events.push({ id: nanoid(), ...action.payload })
      save(state)
    },
  },
})

export const { recordClick } = clicksSlice.actions
export default clicksSlice.reducer


