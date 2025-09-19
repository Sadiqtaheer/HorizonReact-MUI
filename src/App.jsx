import React, { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { loadPlayers } from './store/playerSlice'
import { ThemeProvider, createTheme } from '@mui/material/styles'
import Container from '@mui/material/Container'
import CssBaseline from '@mui/material/CssBaseline'
import Header from './components/Header'
import PlayerForm from './components/PlayerForm'
import PlayerTable from './components/PlayerTable'
import ActionButtons from './components/ActionButtons'
import Notification from './components/Notification'

const theme = createTheme({ palette: { mode:'dark', primary:{ main:'#00e5ff' }, background:{ default:'#0f172a', paper:'#111827' } } })

export default function App(){
  const dispatch = useDispatch()
  const [notification, setNotification] = useState(null)
  useEffect(()=>{ async function fetchPlayers(){ try{ const res = await fetch('/samplePlayers.json'); const data = await res.json(); dispatch(loadPlayers(data)) }catch(e){ console.error(e) } } fetchPlayers() },[dispatch])
  const notify = (message, type='info')=>{ setNotification({message, type}) }
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Header />
      <Container maxWidth="md" sx={{pt:4}}>
        <PlayerForm notify={notify}/>
        <ActionButtons notify={notify}/>
        <PlayerTable notify={notify}/>
        {notification && <Notification message={notification.message} type={notification.type} onClose={()=>setNotification(null)}/>} 
      </Container>
    </ThemeProvider>
  )
}
