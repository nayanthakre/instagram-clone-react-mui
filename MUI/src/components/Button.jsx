import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import SettingsIcon from '@mui/icons-material/Settings';

export default function ColorButtons() {
  return (
    <Stack direction="row" spacing={2}>
      <Button color="secondary" size='small' startIcon={<SettingsIcon/>}>Secondary</Button>
      <Button variant="contained" color="success">
        Success
      </Button>
      <Button variant="outlined" color="error">
        Error
      </Button>

      <Button variant='contained' sx={{
        backgroundColor: 'purple',
        color: 'red',
        '&:hover': {
          backgroundColor: 'pink',
          color: 'blue',
        }
      }}> nayan </Button>
      
    </Stack>

    
  );
}
