import React from 'react'
import { useDispatch } from 'react-redux'
import Stack from '@mui/material/Stack'
import Button from '@mui/material/Button'
import { sortByDuration, showTop3, resetTable } from '../store/playerSlice'

export default function ActionButtons({ notify }){
  const dispatch = useDispatch()
  return (
    <Stack direction="row" spacing={2} justifyContent="center" sx={{mb:3}}>
      <Button variant="outlined" color="primary" onClick={()=>{dispatch(sortByDuration()); notify('Sorted by duration','info')}}>Sort by Time</Button>
      <Button variant="contained" color="success" onClick={()=>{dispatch(showTop3()); notify('Showing Top 3','success')}}>Top 3</Button>
      <Button variant="outlined" color="error" onClick={()=>{dispatch(resetTable()); notify('Reset table','info')}}>Reset</Button>
    </Stack>
  )
}
