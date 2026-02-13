"use client";

import { Container, Typography, Box, Paper, useTheme } from "@mui/material";

export default function PrivacyPolicy() {
  const theme = useTheme();

  return (
    <Container maxWidth="md" sx={{ py: 8 }}>
      <Box sx={{ textAlign: "center", mb: 6 }}>
        <Typography
          variant="h4"
          component="h1"
          sx={{
            color: theme.palette.primary.main,
            fontWeight: 700,
            mb: 2,
          }}
        >
          Privacy Policy
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Last updated: {new Date().toLocaleDateString()}
        </Typography>
      </Box>

      <Paper 
        elevation={0}
        sx={{
          p: 4,
          border: 1,
          borderColor: 'divider',
          borderRadius: 2,
        }}
      >
        <Box sx={{ lineHeight: 1.8 }}>
          <Typography variant="h6" gutterBottom color="primary">
            Information We Collect
          </Typography>
          <Typography variant="body1" paragraph color="text.primary">
            We collect information you provide directly to us, such as when you create an account, 
            subscribe to our newsletter, or contact us for support. This may include your name, 
            email address, and any messages you send to us.
          </Typography>

          <Typography variant="h6" gutterBottom color="primary" sx={{ mt: 4 }}>
            How We Use Your Information
          </Typography>
          <Typography variant="body1" paragraph color="text.primary">
            We use the information we collect to provide, maintain, and improve our services, 
            send you technical notices and support messages, and communicate with you about 
            news and information we think will be of interest to you.
          </Typography>

          <Typography variant="h6" gutterBottom color="primary" sx={{ mt: 4 }}>
            Information Sharing
          </Typography>
          <Typography variant="body1" paragraph color="text.primary">
            We do not sell, trade, or otherwise transfer your personal information to third parties 
            without your consent, except as described in this policy. We may share your information 
            with service providers who assist us in operating our website and conducting our business.
          </Typography>

          <Typography variant="h6" gutterBottom color="primary" sx={{ mt: 4 }}>
            Data Security
          </Typography>
          <Typography variant="body1" paragraph color="text.primary">
            We implement appropriate security measures to protect your personal information against 
            unauthorized access, alteration, disclosure, or destruction. However, no method of 
            transmission over the internet is 100% secure.
          </Typography>

          <Typography variant="h6" gutterBottom color="primary" sx={{ mt: 4 }}>
            Contact Us
          </Typography>
          <Typography variant="body1" color="text.primary">
            If you have any questions about this Privacy Policy, please contact us through our 
            contact form or email us directly.
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
}
