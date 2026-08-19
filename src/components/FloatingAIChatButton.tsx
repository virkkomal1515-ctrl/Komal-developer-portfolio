import { Fab, Stack, Typography } from '@mui/material';
import ChatBubbleRoundedIcon from '@mui/icons-material/ChatBubbleRounded';

interface FloatingAIChatButtonProps {
  onClick?: () => void;
}

const FloatingAIChatButton = ({ onClick }: FloatingAIChatButtonProps) => {
  return (
    <Fab
      color="primary"
      variant="extended"
      onClick={onClick}
      aria-label="Open AI assistant"
      sx={{
        position: 'fixed',
        right: { xs: 18, md: 32 },
        bottom: { xs: 18, md: 28 },
        zIndex: 1400,
        borderRadius: 999,
        background: 'linear-gradient(135deg, #00A896 0%, #00B4D8 100%)',
        color: '#fff',
        px: 2.2,
        py: 1.5,
        boxShadow: '0 18px 32px rgba(0, 168, 150, 0.28)',
        textTransform: 'none',
        fontWeight: 700,
        '&:hover': {
          background: 'linear-gradient(135deg, #009883 0%, #0195B6 100%)',
        },
      }}
    >
      <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
        <ChatBubbleRoundedIcon />
        <Typography variant="button">Chat with AI Recruiter</Typography>
      </Stack>
    </Fab>
  );
};

export default FloatingAIChatButton;
