"use client";

import * as React from "react";
import Image from "next/image";
import {
  Box,
  Container,
  Grid,
  Typography,
  Link,
  IconButton,
  useTheme,
  Divider,
} from "@mui/material";
import InstagramIcon from "@mui/icons-material/Instagram";
import TwitterIcon from "@mui/icons-material/Twitter";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import EmailIcon from "@mui/icons-material/Email";

export default function Footer() {
  const theme = useTheme();
  const logourl = `/news-24x7.png`;

  const links = [
    { label: "Home", href: "/" },
    { label: "Contact", href: "/contact" },
    { label: "Privacy Policy", href: "/privacy-policy" },
  ];

  const categories = [
    { label: "Home", href: "/" },
    { label: "World", href: "/world" },
    { label: "Business", href: "/business" },
    { label: "Technology", href: "/technology" },
    { label: "Sports", href: "/sports" },
  ];

  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: theme.palette.mode === 'light' ? '#1a1a1a' : theme.palette.background.paper,
        color: theme.palette.mode === 'light' ? '#ffffff' : theme.palette.text.primary,
        mt: 8,
        pt: 6,
        pb: 3,
      }}
    >
      <Container maxWidth="xl">
        <Grid container spacing={4}>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Link href="/">
              <Image
                src={logourl}
                alt="iNews"
                width={100}
                height={100}
                style={{
                  cursor: "pointer",
                  filter: theme.palette.mode === 'light' ? 'brightness(1.2)' : 'none',
                }}
                priority
              />
            </Link>
            <Typography 
              variant="body2" 
              sx={{ 
                mt: 2, 
                lineHeight: 1.7,
                color: theme.palette.mode === 'light' ? '#d1d5db' : theme.palette.text.secondary,
              }}
            >
              Your trusted source for the latest news across the globe. Stay informed with real-time updates.
            </Typography>
          </Grid>

          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Typography
              variant="h6"
              sx={{ 
                mb: 2, 
                fontWeight: 700,
                color: theme.palette.mode === 'light' ? '#ffffff' : theme.palette.primary.main,
              }}
            >
              Quick Links
            </Typography>
            {links.map((item) => (
              <Typography key={item.label} variant="body2" sx={{ mb: 1.5 }}>
                <Link
                  href={item.href}
                  underline="none"
                  sx={{
                    color: theme.palette.mode === 'light' ? '#d1d5db' : theme.palette.text.primary,
                    "&:hover": { 
                      color: theme.palette.primary.main,
                    },
                    transition: "color 0.2s ease",
                  }}
                >
                  {item.label}
                </Link>
              </Typography>
            ))}
          </Grid>

          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Typography
              variant="h6"
              sx={{ 
                mb: 2, 
                fontWeight: 700,
                color: theme.palette.mode === 'light' ? '#ffffff' : theme.palette.primary.main,
              }}
            >
              Categories
            </Typography>
            {categories.map((item) => (
              <Typography key={item.label} variant="body2" sx={{ mb: 1.5 }}>
                <Link
                  href={item.href}
                  underline="none"
                  sx={{
                    color: theme.palette.mode === 'light' ? '#d1d5db' : theme.palette.text.primary,
                    "&:hover": { 
                      color: theme.palette.primary.main,
                    },
                    transition: "color 0.2s ease",
                  }}
                >
                  {item.label}
                </Link>
              </Typography>
            ))}
          </Grid>

          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Typography
              variant="h6"
              sx={{ 
                mb: 2, 
                fontWeight: 700,
                color: theme.palette.mode === 'light' ? '#ffffff' : theme.palette.primary.main,
              }}
            >
              Connect With Us
            </Typography>
            <Typography 
              variant="body2" 
              sx={{ 
                mb: 2,
                color: theme.palette.mode === 'light' ? '#d1d5db' : theme.palette.text.secondary,
              }}
            >
              Follow us on social media for the latest updates
            </Typography>
            <Box sx={{ display: "flex", gap: 1 }}>
              <IconButton
                component="a"
                target="_blank"
                rel="noopener noreferrer"
                href="https://www.instagram.com/inews24by7"
                sx={{ 
                  color: theme.palette.mode === 'light' ? '#d1d5db' : theme.palette.text.secondary,
                  backgroundColor: theme.palette.mode === 'light' ? 'rgba(255,255,255,0.1)' : 'transparent',
                  "&:hover": { 
                    color: theme.palette.primary.main,
                    backgroundColor: theme.palette.mode === 'light' ? 'rgba(255,255,255,0.2)' : 'rgba(220, 38, 38, 0.1)',
                  } 
                }}
              >
                <InstagramIcon />
              </IconButton>
              <IconButton
                component="a"
                target="_blank"
                rel="noopener noreferrer"
                href="#"
                sx={{ 
                  color: theme.palette.mode === 'light' ? '#d1d5db' : theme.palette.text.secondary,
                  backgroundColor: theme.palette.mode === 'light' ? 'rgba(255,255,255,0.1)' : 'transparent',
                  "&:hover": { 
                    color: theme.palette.primary.main,
                    backgroundColor: theme.palette.mode === 'light' ? 'rgba(255,255,255,0.2)' : 'rgba(220, 38, 38, 0.1)',
                  } 
                }}
              >
                <TwitterIcon />
              </IconButton>
              <IconButton
                component="a"
                target="_blank"
                rel="noopener noreferrer"
                href="#"
                sx={{ 
                  color: theme.palette.mode === 'light' ? '#d1d5db' : theme.palette.text.secondary,
                  backgroundColor: theme.palette.mode === 'light' ? 'rgba(255,255,255,0.1)' : 'transparent',
                  "&:hover": { 
                    color: theme.palette.primary.main,
                    backgroundColor: theme.palette.mode === 'light' ? 'rgba(255,255,255,0.2)' : 'rgba(220, 38, 38, 0.1)',
                  } 
                }}
              >
                <LinkedInIcon />
              </IconButton>
              <IconButton
                component="a"
                href="/contact"
                sx={{ 
                  color: theme.palette.mode === 'light' ? '#d1d5db' : theme.palette.text.secondary,
                  backgroundColor: theme.palette.mode === 'light' ? 'rgba(255,255,255,0.1)' : 'transparent',
                  "&:hover": { 
                    color: theme.palette.primary.main,
                    backgroundColor: theme.palette.mode === 'light' ? 'rgba(255,255,255,0.2)' : 'rgba(220, 38, 38, 0.1)',
                  } 
                }}
              >
                <EmailIcon />
              </IconButton>
            </Box>
          </Grid>
        </Grid>

        <Divider 
          sx={{ 
            my: 4,
            borderColor: theme.palette.mode === 'light' ? 'rgba(255,255,255,0.1)' : theme.palette.divider,
          }} 
        />

        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            justifyContent: "space-between",
            alignItems: "center",
            gap: 2,
          }}
        >
          <Typography 
            variant="body2" 
            sx={{ 
              color: theme.palette.mode === 'light' ? '#9ca3af' : theme.palette.text.secondary,
            }}
          >
            © {new Date().getFullYear()}{" "}
            <Box 
              component="span" 
              sx={{ 
                color: theme.palette.primary.main,
                fontWeight: 600,
              }}
            >
              iNews 24×7
            </Box>
            . All Rights Reserved.
          </Typography>
          <Typography 
            variant="body2" 
            sx={{ 
              color: theme.palette.mode === 'light' ? '#9ca3af' : theme.palette.text.secondary,
            }}
          >
            Powered by AI • Real-time News Updates
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
