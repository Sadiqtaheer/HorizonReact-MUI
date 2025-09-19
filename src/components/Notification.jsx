import React from 'react'
import Snackbar from '@mui/material/Snackbar'
import Alert from '@mui/material/Alert'

export default function Notification({ message, type='info', onClose }){
  const severity = type === 'success' ? 'success' : type === 'error' ? 'error' : 'info'
  return (
    <Snackbar open={Boolean(message)} autoHideDuration={3000} onClose={onClose} anchorOrigin={{vertical:'top', horizontal:'right'}}>
      <Alert onClose={onClose} severity={severity} sx={{width:'100%'}}>{message}</Alert>
    </Snackbar>
  )
}
