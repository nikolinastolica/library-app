import { Typography, Button } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import styles from './NotFound.module.css'

export default function NotFound() {
  const navigate = useNavigate()

  return (
    <div className={styles.wrapper}>
      <Typography variant="h3" gutterBottom>404</Typography>
      <Typography variant="body1" color="text.secondary" gutterBottom>
        Page not found
      </Typography>
      <Button variant="contained" onClick={() => navigate('/')}>
        Back to home
      </Button>
    </div>
  )
}
