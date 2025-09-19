import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import Paper from '@mui/material/Paper'
import IconButton from '@mui/material/IconButton'
import DeleteIcon from '@mui/icons-material/Delete'
import { removePlayer } from '../store/playerSlice'

export default function PlayerTable({ notify }){
  const players = useSelector(s=>s.players.list)
  const dispatch = useDispatch()
  const sorted = [...players].sort((a,b)=>b.score-a.score)
  if(sorted.length===0) return <p style={{opacity:0.7}}>No players</p>
  const getPosition = (i)=>{ if(i===0) return '🥇 1st'; if(i===1) return '🥈 2nd'; if(i===2) return '🥉 3rd'; return `${i+1}th` }
  return (
    <TableContainer component={Paper} sx={{mb:3}}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Name</TableCell>
            <TableCell>Score</TableCell>
            <TableCell>Duration</TableCell>
            <TableCell>Position</TableCell>
            <TableCell>Action</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {sorted.map((p,i)=> (
            <TableRow key={p.id}>
              <TableCell>{p.name}</TableCell>
              <TableCell>{p.score.toLocaleString()}</TableCell>
              <TableCell>{p.duration} mins</TableCell>
              <TableCell>{getPosition(i)}</TableCell>
              <TableCell>
                <IconButton onClick={()=>{dispatch(removePlayer(p.id)); notify(`Removed ${p.name}`,'info')}} color="error"><DeleteIcon/></IconButton>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  )
}
