import React, { useRef, useState } from "react";
import {
  Box,
  Typography,
  TextField,
  Button,
  MenuItem,
  Alert,
} from "@mui/material";
import emailjs from "@emailjs/browser";
import { getContactMeFormStyles } from "../../Pages/styles";

const ContactMe = ({ darkMode }) => {
  const styles = getContactMeFormStyles(darkMode);
  const formRef = useRef(null);

  const [topic, setTopic] = useState("");
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccess(false);
    setError(false);
    setLoading(true);
   
    emailjs
      .sendForm(
        process.env.REACT_APP_SERVICE_ID,
        process.env.REACT_APP_TEMPLATE_ID,
        formRef.current,
        process.env.REACT_APP_PUBLIC_KEY
      )
      .then(
        () => {
          setSuccess(true);
          setLoading(false);
          setTopic(""); 
          formRef.current.reset();
        
          setTimeout(() => {
            setSuccess(false);
          }, 4000);
        },
        (err) => {
          console.error("EmailJS error:", err);
          setError(true);
          setLoading(false);

          setTimeout(() => {
            setError(false);
          }, 4000);
        }
      );
  };

  return (
    <Box component="section" id="contactMe" sx={styles.section}>
      <Box sx={styles.card}>
        {/* Header */}
        <Box sx={styles.header}>
          <Typography variant="h5" sx={styles.subtitle}>Get In Touch</Typography>
          <Typography variant="h3" sx={styles.title}>Contact Me</Typography>
          <Typography sx={styles.description}>
            Feel free to reach out for collaboration, opportunities, or just to
            say hi 👋
          </Typography>
        </Box>

        {/* Form */}
        <Box
          component="form"
          ref={formRef}
          onSubmit={handleSubmit}
          sx={styles.form}
        >
          {/* Name + Contact */}
          <Box sx={styles.formGrid}>
            <TextField
              name="first_name"
              label="First Name"
              required
              fullWidth
            />
            <TextField
              name="last_name"
              label="Last Name"
              required
              fullWidth
            />
            <TextField
              name="email"
              label="Email"
              type="email"
              required
              fullWidth
            />
            <TextField
              name="phone"
              label="Phone Number"
              type="tel"
              fullWidth
            />
          </Box>

          {/* Topic */}
          <TextField
            select
            name="topic"
            label="Choose a topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            required
            fullWidth
            sx={styles.fullWidthField}
            >
                <MenuItem value="">Select One…</MenuItem>
                <MenuItem value="Collaboration">Collaboration</MenuItem>
                <MenuItem value="Job Opportunity">Job Opportunity</MenuItem>
                <MenuItem value="General Inquiry">General Inquiry</MenuItem>
          </TextField>

          {/* Message */}
          <TextField
            name="message"
            label="Message"
            multiline
            rows={6}
            required
            fullWidth
            sx={styles.fullWidthField}
          />

          {/* Alerts */}
          {success && (
            <Alert severity="success" sx={{ mt: 2 }}>
              Message sent successfully!
            </Alert>
          )}

          {error && (
            <Alert severity="error" sx={{ mt: 2 }}>
              Something went wrong. Please try again.
            </Alert>
          )}

          {/* Submit */}
          <Box sx={styles.submitWrapper}>
            <Button
              type="submit"
              variant="contained"
              disabled={loading}
              sx={styles.submitBtn}
            >
              {loading ? "Sending..." : "Submit"}
            </Button>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default ContactMe;
