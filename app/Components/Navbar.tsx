"use client";

import * as React from "react";
import Image from "next/image";
import {
  AppBar,
  Toolbar,
  IconButton,
  Button,
  Box,
  useMediaQuery,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  useTheme,
  Container,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import Brightness4Icon from "@mui/icons-material/Brightness4";
import Brightness7Icon from "@mui/icons-material/Brightness7";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { useThemeMode } from "../theme/ThemeProvider";

export default function Navbar() {
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const theme = useTheme();
  const { mode, toggleTheme } = useThemeMode();
  const pathname = usePathname();

  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const toggleDrawer = () => setDrawerOpen(!drawerOpen);

  const navItems = [
    { label: "Home", path: "/" },
    { label: "World", path: "/world" },
    { label: "Nation", path: "/nation" },
    { label: "Business", path: "/business" },
    { label: "Technology", path: "/technology" },
    { label: "Entertainment", path: "/entertainment" },
    { label: "Sports", path: "/sports" },
    { label: "Science", path: "/science" },
    { label: "Health", path: "/health" },
  ];

  const logourl = `/news-24x7.png`;

  return (
    <>
      <AppBar position="sticky" elevation={0}>
        <Container maxWidth="xl">
          <Toolbar sx={{ display: "flex", justifyContent: "space-between", py: 1.5 }}>
            <Box sx={{ display: "flex", alignItems: "center" }}>
              <Link
                href="/"
                style={{
                  display: "flex",
                  alignItems: "center",
                  textDecoration: "none",
                }}
              >
                <Image
                  src={logourl}
                  alt="iNews"
                  width={100}
                  height={100}
                  style={{
                    cursor: "pointer",
                  }}
                  priority
                />
              </Link>
            </Box>

            {/* Desktop Menu */}
            {!isMobile ? (
              <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                {navItems.map((item) => {
                  const isActive = item.path === "/" 
                    ? pathname === "/" 
                    : pathname.startsWith(item.path);

                  return (
                    <Button
                      key={item.label}
                      href={item.path}
                      variant="text"
                      size="small"
                      sx={{
                        minWidth: "auto",
                        px: 1.5,
                        py: 0.75,
                        fontWeight: isActive ? 600 : 500,
                        fontSize: "0.875rem",
                        color: isActive ? theme.palette.primary.main : theme.palette.text.primary,
                        borderBottom: isActive ? `2px solid ${theme.palette.primary.main}` : "2px solid transparent",
                        borderRadius: 0,
                        "&:hover": {
                          backgroundColor: "transparent",
                          color: theme.palette.primary.main,
                          borderBottom: `2px solid ${theme.palette.primary.main}`,
                        }
                      }}
                    >
                      {item.label}
                    </Button>
                  );
                })}
                <IconButton 
                  onClick={toggleTheme} 
                  sx={{ 
                    ml: 2,
                    color: theme.palette.text.primary,
                  }}
                >
                  {mode === 'dark' ? <Brightness7Icon /> : <Brightness4Icon />}
                </IconButton>
              </Box>
            ) : (
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <IconButton 
                  onClick={toggleTheme}
                  sx={{ color: theme.palette.text.primary }}
                >
                  {mode === 'dark' ? <Brightness7Icon /> : <Brightness4Icon />}
                </IconButton>
                <IconButton 
                  onClick={toggleDrawer}
                  sx={{ color: theme.palette.text.primary }}
                >
                  <MenuIcon />
                </IconButton>
              </Box>
            )}
          </Toolbar>
        </Container>
      </AppBar>

      <Drawer anchor="right" open={drawerOpen} onClose={toggleDrawer}>
        <Box
          sx={{
            width: 280,
            height: "100%",
          }}
          role="presentation"
          onClick={toggleDrawer}
        >
          <Box sx={{ p: 3, borderBottom: 1, borderColor: 'divider' }}>
            <Image
              src={logourl}
              alt="iNews"
              width={80}
              height={80}
            />
          </Box>
          <List>
            {navItems.map((item) => {
              const isActive = item.path === "/" 
                ? pathname === "/" 
                : pathname.startsWith(item.path);

              return (
                <ListItem key={item.label} disablePadding>
                  <ListItemButton
                    component="a"
                    href={item.path}
                    selected={isActive}
                    sx={{
                      mx: 1,
                      borderRadius: 1,
                      mb: 0.5,
                    }}
                  >
                    <ListItemText
                      primary={item.label}
                      sx={{
                        color: isActive ? theme.palette.primary.main : "inherit",
                        fontWeight: isActive ? 600 : 400,
                      }}
                    />
                  </ListItemButton>
                </ListItem>
              );
            })}
          </List>
        </Box>
      </Drawer>
    </>
  );
}
