import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addPlayer } from '../store/playerSlice'
import Box from '@mui/material/Box'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'
import Stack from '@mui/material/Stack'

export default function PlayerForm({ notify }){
  const dispatch = useDispatch()
  const [name,setName] = useState('')
  const [score,setScore] = useState('')
  const [duration,setDuration] = useState('')
  const handleSubmit = async (e)=>{ e.preventDefault(); if(!name||!score||!duration){ notify('Please fill all fields','error'); return } await new Promise(r=>setTimeout(r,300)); dispatch(addPlayer({name, score:Number(score), duration:Number(duration)})); notify(`Player \"${name}\" added`,'success'); setName(''); setScore(''); setDuration('') }
  return (
    <Box component="form" onSubmit={handleSubmit} sx={{mb:3}}>
      <Stack direction={{xs:'column', sm:'row'}} spacing={2}>
        <TextField label="Player Name" value={name} onChange={e=>setName(e.target.value)} fullWidth />
        <TextField label="Score" type="number" value={score} onChange={e=>setScore(e.target.value)} sx={{width:{sm:140}}}/>
        <TextField label="Duration (mins)" type="number" value={duration} onChange={e=>setDuration(e.target.value)} sx={{width:{sm:160}}}/>
        <Button variant="contained" color="primary" type="submit">Add Player</Button>
      </Stack>
    </Box>
  )
}
