/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @next/next/no-img-element */
"use client";

import { useEffect, useState } from "react";
import { 
  Card, 
  CardContent, 
  Typography, 
  Container, 
  Box,
  Chip,
  CardMedia,
  useTheme,
  Skeleton,
  Divider,
} from "@mui/material";
import Link from "next/link";
import Grid from "@mui/material/Grid";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import AccessTimeIcon from "@mui/icons-material/AccessTime";

interface ImageItem {
  publicUrl: string;
}

export default function NewsCardGenerator({ category }: { category: string }) {
  const theme = useTheme();
  const [titles, setTitles] = useState<string[]>([]);
  const [shortTitles, setShortTitles] = useState<string[]>([]);
  const [descriptions, setDescriptions] = useState<string[]>([]);
  const [images, setImages] = useState<ImageItem[]>([]);
  const [articles, setArticles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      setLoading(true);

      const res = await fetch(`/api/news-cache?category=${category}`, {
        cache: "no-store",
      });

      const data = await res.json();

      setTitles(data.titles || []);
      setShortTitles(data.shortened_titles || []);
      setDescriptions(data.descriptions || []);
      setImages(data.images || []);
      setArticles(data.articles || []);

      setLoading(false);
    }

    load();
  }, [category]);

  if (loading) {
    return (
      <Container maxWidth="xl" sx={{ py: 4 }}>
        <Grid container spacing={4}>
          <Grid size={{ xs: 12, lg: 8 }}>
            <Skeleton variant="rectangular" height={400} sx={{ borderRadius: 2, mb: 3 }} />
            <Skeleton variant="rectangular" height={200} sx={{ borderRadius: 2, mb: 3 }} />
          </Grid>
          <Grid size={{ xs: 12, lg: 4 }}>
            <Skeleton variant="rectangular" height={600} sx={{ borderRadius: 2 }} />
          </Grid>
        </Grid>
      </Container>
    );
  }

  const topStory = titles[0];
  const trendingStories = titles.slice(1, 7); // 6 trending stories for sidebar
  const allOtherStories = titles.slice(1); // All stories except top story for grid

  return (
    <Box sx={{ backgroundColor: theme.palette.background.default, minHeight: "100vh" }}>
      <Container maxWidth="xl" sx={{ py: 4 }}>
        {/* Header */}
        <Box sx={{ mb: 4 }}>
          <Typography 
            variant="h3" 
            component="h1" 
            sx={{ 
              fontWeight: 700, 
              mb: 1,
              color: theme.palette.text.primary,
            }}
          >
            {category === "general" ? "Latest News" : `${category.charAt(0).toUpperCase() + category.slice(1)} News`}
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Latest updates • {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </Typography>
        </Box>

        <Grid container spacing={4}>
          {/* Main Content - 70% */}
          <Grid size={{ xs: 12, lg: 8 }}>
            {/* Top Story */}
            {topStory && (
              <Link
                href={`/view/${category}/${articles[0]?.slug}`}
                style={{ textDecoration: "none" }}
              >
                <Card 
                  sx={{ 
                    mb: 4,
                    cursor: "pointer",
                    overflow: "hidden",
                    display: "flex",
                    flexDirection: { xs: "column", sm: "row" },
                    minHeight: { xs: "auto", sm: 320 },
                  }}
                >
                  {images[0]?.publicUrl && (
                    <Box
                      sx={{
                        width: { xs: "100%", sm: "50%" },
                        minHeight: { xs: 250, sm: 320 },
                        position: "relative",
                        overflow: "hidden",
                        flexShrink: 0,
                      }}
                    >
                      <Box
                        component="img"
                        src={images[0].publicUrl}
                        alt={shortTitles[0]}
                        sx={{
                          width: "100%",
                          height: "100%",
                          objectFit: "contain",
                          backgroundColor: "#f5f5f5",
                        }}
                      />
                    </Box>
                  )}
                  <CardContent 
                    sx={{ 
                      p: 3,
                      width: { xs: "100%", sm: "50%" },
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "center",
                    }}
                  >
                    <Chip 
                      label="TOP STORY" 
                      size="small" 
                      color="primary"
                      sx={{ mb: 2, width: "fit-content" }}
                    />
                    <Typography
                      variant="h5"
                      component="h2"
                      sx={{
                        fontWeight: 700,
                        lineHeight: 1.3,
                        mb: 2,
                        color: theme.palette.text.primary,
                        display: "-webkit-box",
                        WebkitLineClamp: 3,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                      }}
                    >
                      {topStory}
                    </Typography>
                    {descriptions[0] && (
                      <Typography
                        variant="body1"
                        sx={{
                          color: theme.palette.text.secondary,
                          lineHeight: 1.6,
                          mb: 2,
                          display: "-webkit-box",
                          WebkitLineClamp: 3,
                          WebkitBoxOrient: "vertical",
                          overflow: "hidden",
                        }}
                      >
                        {descriptions[0]}
                      </Typography>
                    )}
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1, color: "text.secondary", mt: "auto" }}>
                      <AccessTimeIcon fontSize="small" />
                      <Typography variant="body2">
                        {new Date(articles[0]?.publishedAt).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                      </Typography>
                    </Box>
                  </CardContent>
                </Card>
              </Link>
            )}

            {/* All Stories */}
            <Grid container spacing={3}>
              {allOtherStories.map((title, idx) => {
                const actualIdx = idx + 1;
                return (
                  <Grid size={{ xs: 12, sm: 6, md: 4 }} key={actualIdx}>
                    <Link
                      href={`/view/${category}/${articles[actualIdx]?.slug}`}
                      style={{ textDecoration: "none" }}
                    >
                      <Card 
                        sx={{ 
                          height: "100%",
                          display: "flex",
                          flexDirection: "column",
                          cursor: "pointer",
                          minHeight: 280,
                        }}
                      >
                        {images[actualIdx]?.publicUrl && (
                          <CardMedia
                            component="img"
                            height="180"
                            image={images[actualIdx].publicUrl}
                            alt={shortTitles[actualIdx]}
                            sx={{
                              objectFit: "cover",
                            }}
                          />
                        )}
                        <CardContent sx={{ flexGrow: 1, p: 2.5, display: "flex", flexDirection: "column" }}>
                          <Typography
                            variant="h6"
                            component="h3"
                            sx={{
                              fontWeight: 600,
                              lineHeight: 1.4,
                              mb: 1,
                              display: "-webkit-box",
                              WebkitLineClamp: 3,
                              WebkitBoxOrient: "vertical",
                              overflow: "hidden",
                              color: theme.palette.text.primary,
                              fontSize: "1rem",
                            }}
                          >
                            {title}
                          </Typography>
                          <Box sx={{ mt: "auto", display: "flex", alignItems: "center", gap: 1 }}>
                            <AccessTimeIcon fontSize="small" sx={{ color: "text.secondary", fontSize: "1rem" }} />
                            <Typography variant="caption" color="text.secondary">
                              {new Date(articles[actualIdx]?.publishedAt).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                            </Typography>
                          </Box>
                        </CardContent>
                      </Card>
                    </Link>
                  </Grid>
                );
              })}
            </Grid>
          </Grid>

          {/* Sidebar - 30% */}
          <Grid size={{ xs: 12, lg: 4 }}>
            <Card sx={{ position: "sticky", top: 80, backgroundColor: theme.palette.background.paper }}>
              <CardContent sx={{ p: 3 }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 3 }}>
                  <TrendingUpIcon sx={{ color: theme.palette.primary.main }} />
                  <Typography 
                    variant="h6" 
                    sx={{ 
                      fontWeight: 700,
                      color: theme.palette.text.primary,
                    }}
                  >
                    Trending Now
                  </Typography>
                </Box>
                <Divider sx={{ mb: 2 }} />
                
                {trendingStories.map((title, idx) => {
                  const actualIdx = idx + 4;
                  return (
                    <Box key={actualIdx}>
                      <Link
                        href={`/view/${category}/${articles[actualIdx]?.slug}`}
                        style={{ textDecoration: "none" }}
                      >
                        <Box 
                          sx={{ 
                            py: 2,
                            cursor: "pointer",
                            "&:hover": {
                              "& .trending-title": {
                                color: theme.palette.primary.main,
                              }
                            }
                          }}
                        >
                          <Box sx={{ display: "flex", gap: 2 }}>
                            <Typography 
                              variant="h5" 
                              sx={{ 
                                fontWeight: 700, 
                                color: theme.palette.primary.main,
                                minWidth: 30,
                              }}
                            >
                              {idx + 1}
                            </Typography>
                            <Box sx={{ flex: 1 }}>
                              <Typography
                                className="trending-title"
                                variant="body2"
                                sx={{
                                  fontWeight: 600,
                                  lineHeight: 1.4,
                                  mb: 0.5,
                                  display: "-webkit-box",
                                  WebkitLineClamp: 3,
                                  WebkitBoxOrient: "vertical",
                                  overflow: "hidden",
                                  color: theme.palette.text.primary,
                                  transition: "color 0.2s",
                                }}
                              >
                                {title}
                              </Typography>
                              <Typography variant="caption" color="text.secondary">
                                {new Date(articles[actualIdx]?.publishedAt).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                              </Typography>
                            </Box>
                          </Box>
                        </Box>
                      </Link>
                      {idx < trendingStories.length - 1 && <Divider />}
                    </Box>
                  );
                })}
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {titles.length === 0 && !loading && (
          <Box sx={{ textAlign: "center", py: 8 }}>
            <Typography variant="h6" color="text.secondary">
              No articles found for this category
            </Typography>
          </Box>
        )}

        {/* Category Sections */}
        <Box sx={{ mt: 8 }}>
          <Typography 
            variant="h4" 
            sx={{ 
              fontWeight: 700, 
              mb: 4,
              color: theme.palette.text.primary,
            }}
          >
            Explore More Categories
          </Typography>
          
          <Grid container spacing={3}>
            {[
              { name: "Health", path: "/health", icon: "🏥", color: "#10b981", description: "Latest health and wellness news" },
              { name: "Sports", path: "/sports", icon: "⚽", color: "#f59e0b", description: "Sports updates and highlights" },
              { name: "Technology", path: "/technology", icon: "💻", color: "#3b82f6", description: "Tech innovations and trends" },
              { name: "Business", path: "/business", icon: "💼", color: "#8b5cf6", description: "Business and finance news" },
              { name: "Entertainment", path: "/entertainment", icon: "🎬", color: "#ec4899", description: "Entertainment and celebrity news" },
              { name: "Science", path: "/science", icon: "🔬", color: "#06b6d4", description: "Scientific discoveries and research" },
            ].map((cat) => (
              <Grid size={{ xs: 12, sm: 6, md: 4 }} key={cat.name}>
                <Link href={cat.path} style={{ textDecoration: "none" }}>
                  <Card
                    sx={{
                      cursor: "pointer",
                      height: "100%",
                      transition: "all 0.3s ease",
                      "&:hover": {
                        transform: "translateY(-4px)",
                        boxShadow: `0 12px 24px -4px ${cat.color}40`,
                      },
                    }}
                  >
                    <CardContent sx={{ p: 3 }}>
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: 2,
                          mb: 2,
                        }}
                      >
                        <Box
                          sx={{
                            width: 56,
                            height: 56,
                            borderRadius: 2,
                            backgroundColor: `${cat.color}20`,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: "1.75rem",
                          }}
                        >
                          {cat.icon}
                        </Box>
                        <Typography
                          variant="h6"
                          sx={{
                            fontWeight: 700,
                            color: theme.palette.text.primary,
                          }}
                        >
                          {cat.name}
                        </Typography>
                      </Box>
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ lineHeight: 1.6 }}
                      >
                        {cat.description}
                      </Typography>
                    </CardContent>
                  </Card>
                </Link>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Container>
    </Box>
  );
}
