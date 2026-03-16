import * as React from "react";
import Avatar from "@mui/material/Avatar";
import Button from "@mui/material/Button";
import CssBaseline from "@mui/material/CssBaseline";
import TextField from "@mui/material/TextField";
import Paper from "@mui/material/Paper";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { AuthContext } from "../contexts/AuthContext";
import { Snackbar } from "@mui/material";

const defaultTheme = createTheme();

export default function Authentication() {
  const [username, setUsername] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [name, setName] = React.useState("");
  const [error, setError] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [formState, setFormState] = React.useState(0);
  const [open, setOpen] = React.useState(false);

  const { handleRegister, handleLogin } = React.useContext(AuthContext);

  const handleAuth = async () => {
    setError("");
    if (formState === 0) {
      if (!username || !password) {
        setError("Please fill in all fields");
        return;
      }
    }

    if (formState === 1) {
      if (!name || !username || !password) {
        setError("Please fill in all fields");
        return;
      }
    }
    try {
      if (formState === 0) {
        await handleLogin(username, password);
      } else {
        const result = await handleRegister(name, username, password);
        setMessage(result);
        setOpen(true);
        setUsername("");
        setPassword("");
        setName("");
        setFormState(0);
      }
    } catch (err) {
      setError(
        err?.response?.data?.message || err?.message || "Something went wrong!"
      );
    }
  };

  return (
    <ThemeProvider theme={defaultTheme}>
      <CssBaseline />
      <Box sx={{ width: "100vw", height: "100vh" }}>
        <Grid container sx={{ height: "100%" }}>
          {/* LEFT — VIDEO */}
          <Box
            sx={{
              width: "65%",
              height: "100%",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <video
              autoPlay
              muted
              loop
              playsInline
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
              src="/videos/better.mp4"
            />
            <Box
              sx={{
                position: "absolute",
                inset: 0,
              }}
            />
          </Box>

          {/* RIGHT — AUTH FORM */}
          <Grid
            item
            sx={{
              width: "35%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: "#fff",
            }}
          >
            <Paper
              elevation={6}
              sx={{
                width: "100%",
                height: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Box
                sx={{
                  width: "100%",
                  maxWidth: 360,
                  px: 4,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                }}
              >
                <Avatar sx={{ m: 1, bgcolor: "secondary.main" }}>
                  <LockOutlinedIcon />
                </Avatar>

                <Box sx={{ mb: 2 }}>
                  <Button
                    variant={formState === 0 ? "contained" : "text"}
                    onClick={() => {
                      setFormState(0);
                      setError("");
                    }}
                  >
                    Sign In
                  </Button>
                  <Button
                    variant={formState === 1 ? "contained" : "text"}
                    onClick={() => {
                      setFormState(1);
                      setError("");
                    }}
                  >
                    Sign Up
                  </Button>
                </Box>

                <Box component="form" sx={{ width: "100%" }}>
                  {formState === 1 && (
                    <TextField
                      margin="normal"
                      fullWidth
                      label="Full Name"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        setError("");
                      }}
                    />
                  )}

                  <TextField
                    margin="normal"
                    fullWidth
                    label="Username"
                    value={username}
                    onChange={(e) => {
                      setUsername(e.target.value);
                      setError("");
                    }}
                  />

                  <TextField
                    margin="normal"
                    fullWidth
                    label="Password"
                    type="password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setError("");
                    }}
                  />

                  <p style={{ color: "red", minHeight: 20 }}>{error}</p>

                  <Button
                    fullWidth
                    variant="contained"
                    sx={{ mt: 2 }}
                    onClick={handleAuth}
                  >
                    {formState === 0 ? "Login" : "Register"}
                  </Button>
                </Box>
              </Box>
            </Paper>
          </Grid>
        </Grid>
      </Box>

      <Snackbar open={open} autoHideDuration={4000} message={message} />
    </ThemeProvider>
  );
}
