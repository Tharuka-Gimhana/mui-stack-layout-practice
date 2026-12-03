import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import SaveRoundedIcon from '@mui/icons-material/SaveRounded';
import EditRoundedIcon from '@mui/icons-material/EditRounded';
import DeleteRoundedIcon from '@mui/icons-material/DeleteRounded';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';


function App() {
  return(
    <Stack spacing={2}>
        <Stack direction='row' spacing={2} useFlexGap>
            <Button variant='contained' startIcon={<SaveRoundedIcon />}>Save</Button>
            <Button variant='contained' startIcon={<EditRoundedIcon />}>Edit</Button>
            <Button variant='contained' startIcon={<DeleteRoundedIcon />}>Delete</Button>
        </Stack>
        <Stack direction='row' sx={{
            justifyContent: 'space-between',
            alignItems: 'center',
            border: 1,
            p: 2,
            borderRadius: 5, // 1 = 4px
        }}>
            <Typography variant='h5' color='textPrimary' sx={{ 
                fontWeight: 'bold', 
                textTransform: 'uppercase', 
                fontFamily: 'poppins',    
            }}>My App</Typography>
            <Stack direction='row' spacing={1}>
                <Button variant='outlined'>Login</Button>
                <Button variant='contained'>Sign Up</Button>
            </Stack>
        </Stack>
        <Stack direction='row' spacing={2} useFlexGap 
        divider={<Divider orientation='vertical' flexItem />} sx={{
            border: 1,
            p: 2,
            borderRadius: 1,
            justifyContent: 'end',
            borderColor: 'gray',
        }}>
            <Typography variant='body2'>Home</Typography>
            <Typography variant='body2'>About</Typography>
            <Typography variant='body2'>Contact</Typography>
        </Stack>
    </Stack>
  );
}

export default App;