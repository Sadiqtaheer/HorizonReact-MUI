import React from 'react'
import AppBar from '@mui/material/AppBar'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'
import SportsEsportsIcon from '@mui/icons-material/SportsEsports'

export default function Header(){
  return (
    <AppBar position="static" color="transparent" elevation={0} sx={{backdropFilter:'blur(6px)', background:'linear-gradient(90deg, rgba(2,6,23,0.6), rgba(2,6,23,0.3))'}}>
      <Toolbar sx={{justifyContent:'center'}}>
        <SportsEsportsIcon sx={{mr:1, color:'#00e5ff'}}/>
        <Typography variant="h6" component="div" sx={{color:'#00e5ff', fontWeight:700}}>
          Horizine Gaming Tournament
        </Typography>
      </Toolbar>
    </AppBar>
  )
}
