/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEffect, useState } from "react";
import { 
  Card, 
  CardContent, 
  Typography, 
  Box,
  CardMedia,
  useTheme,
  Skeleton,
} from "@mui/material";
import Link from "next/link";
import Grid from "@mui/material/Grid";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

interface CategorySectionProps {
  category: string;
  displayName: string;
}

export default function CategorySection({ category, displayName }: CategorySectionProps) {
  const theme = useTheme();
  const [news, setNews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const res = await fetch(`/api/news-cache?category=${category}`, {
          cache: "no-store",
        });
        const data = await res.json();

        const newsItems = data.titles?.slice(0, 4).map((title: string, idx: number) => ({
          title,
          image: data.images?.[idx]?.publicUrl,
          slug: data.articles?.[idx]?.slug,
        })) || [];

        setNews(newsItems);
      } catch (error) {
        console.error('Error fetching category news:', error);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [category]);

  if (loading) {
    return (
      <Box sx={{ mb: 4 }}>
        <Skeleton variant="text" width={150} height={40} sx={{ mb: 2 }} />
        <Grid container spacing={2}>
          <Grid size={{ xs: 12, md: 6 }}>
            <Skeleton variant="rectangular" height={200} sx={{ borderRadius: 2 }} />
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Skeleton variant="rectangular" height={60} sx={{ borderRadius: 2, mb: 1.5 }} />
            <Skeleton variant="rectangular" height={60} sx={{ borderRadius: 2, mb: 1.5 }} />
            <Skeleton variant="rectangular" height={60} sx={{ borderRadius: 2 }} />
          </Grid>
        </Grid>
      </Box>
    );
  }

  if (news.length === 0) return null;

  const mainNews = news[0];
  const sideNews = news.slice(1, 4);

  return (
    <Box sx={{ mb: 4 }}>
      {/* Category Header */}
      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 2 }}>
        <Typography 
          variant="h5" 
          sx={{ 
            fontWeight: 700,
            color: theme.palette.text.primary,
            fontSize: "1.5rem",
          }}
        >
          {displayName}
        </Typography>
        <Link href={`/${category}`} style={{ textDecoration: "none" }}>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 0.5,
              color: theme.palette.primary.main,
              cursor: "pointer",
              "&:hover": {
                textDecoration: "underline",
              }
            }}
          >
            <Typography variant="body2" sx={{ fontWeight: 600, fontSize: "0.875rem" }}>
              View All
            </Typography>
            <ArrowForwardIcon sx={{ fontSize: "1rem" }} />
          </Box>
        </Link>
      </Box>

      <Grid container spacing={2}>
        {/* Main News - Left Side */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Link
            href={`/view/${category}/${mainNews.slug}`}
            style={{ textDecoration: "none" }}
          >
            <Card
              sx={{
                height: "100%",
                cursor: "pointer",
                overflow: "hidden",
              }}
            >
              {mainNews.image && (
                <CardMedia
                  component="img"
                  height="180"
                  image={mainNews.image}
                  alt={mainNews.title}
                  sx={{
                    objectFit: "cover",
                  }}
                />
              )}
              <CardContent sx={{ p: 2 }}>
                <Typography
                  variant="body1"
                  sx={{
                    fontWeight: 600,
                    lineHeight: 1.4,
                    fontSize: "0.95rem",
                    color: theme.palette.text.primary,
                    display: "-webkit-box",
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                  }}
                >
                  {mainNews.title}
                </Typography>
              </CardContent>
            </Card>
          </Link>
        </Grid>

        {/* Side News - Right Side */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5, height: "100%" }}>
            {sideNews.map((item, idx) => (
              <Link
                key={idx}
                href={`/view/${category}/${item.slug}`}
                style={{ textDecoration: "none", flex: 1 }}
              >
                <Card
                  sx={{
                    cursor: "pointer",
                    height: "100%",
                    display: "flex",
                    overflow: "hidden",
                  }}
                >
                  {item.image && (
                    <CardMedia
                      component="img"
                      sx={{
                        width: 100,
                        height: "100%",
                        objectFit: "cover",
                      }}
                      image={item.image}
                      alt={item.title}
                    />
                  )}
                  <CardContent sx={{ flex: 1, p: 1.5, display: "flex", alignItems: "center" }}>
                    <Typography
                      variant="body2"
                      sx={{
                        fontWeight: 600,
                        lineHeight: 1.3,
                        fontSize: "0.85rem",
                        color: theme.palette.text.primary,
                        display: "-webkit-box",
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                      }}
                    >
                      {item.title}
                    </Typography>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
}
