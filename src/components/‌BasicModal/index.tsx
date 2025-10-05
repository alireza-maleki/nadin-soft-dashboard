import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
} from "@mui/material";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

interface Props {
  open: boolean;
  onClose?: () => void;
}

export default function BasicModal({ open = true, onClose }: Props) {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const handleRetry = () => {
    if (onClose) onClose();
    navigate("/login");
  };

  return (
    <Dialog
      open={open}
      onClose={handleRetry}
      PaperProps={{
        sx: {
          width: "500px",
          padding: "16px",
          textAlign: "center",
          borderRadius: "20px",
          boxShadow: "0 8px 32px rgba(0,0,0,0.15)",
        },
      }}
    >
      <DialogTitle sx={{ fontSize: "22px", fontWeight: 800, color: "red" }}>
        {t("error")}
      </DialogTitle>
      <DialogContent>
        <Typography sx={{ fontSize: "18px", fontWeight: 400 }}>
          {t("invalid_city")}
        </Typography>
      </DialogContent>
      <DialogActions>
        <Button
          onClick={handleRetry}
          variant="contained"
          sx={{
            px: 4,
            py: 1,
            fontWeight: "bold",
            borderRadius: "4px",
            background: "linear-gradient(135deg, #ff416c 0%, #ff4b2b 100%)",
            "&:hover": {
              background: "linear-gradient(135deg, #ff4b2b 0%, #ff416c 100%)",
            },
          }}
        >
          {t("back_home")}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
