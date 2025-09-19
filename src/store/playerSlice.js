import { createSlice } from '@reduxjs/toolkit'

const initialState = { list: [], originalList: [], idCounter: 6, isShowingTop3: false }

const playerSlice = createSlice({ name: 'players', initialState, reducers: {
  loadPlayers(state, action){ state.list = action.payload; state.originalList = action.payload },
  addPlayer(state, action){ const { name, score, duration } = action.payload; if(state.list.some(p=>p.name.toLowerCase()===name.toLowerCase())) return; const newPlayer={id: state.idCounter, name, score, duration}; state.list.push(newPlayer); state.originalList.push(newPlayer); state.idCounter++ },
  removePlayer(state, action){ state.list = state.list.filter(p=>p.id!==action.payload); state.originalList = state.originalList.filter(p=>p.id!==action.payload) },
  sortByDuration(state){ state.list = [...state.list].sort((a,b)=>b.duration-a.duration); state.isShowingTop3=false },
  showTop3(state){ state.list = [...state.list].sort((a,b)=>b.score-a.score).slice(0,3); state.isShowingTop3=true },
  resetTable(state){ state.list = [...state.originalList]; state.isShowingTop3=false }
}})

export const { loadPlayers, addPlayer, removePlayer, sortByDuration, showTop3, resetTable } = playerSlice.actions
export default playerSlice.reducer
