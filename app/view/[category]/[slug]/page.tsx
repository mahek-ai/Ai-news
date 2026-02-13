/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { use, useEffect, useState } from "react";
import { 
  Card, 
  CardContent, 
  Typography, 
  Box, 
  Container,
  Chip,
  Button,
  Skeleton,
  useTheme,
  Divider,
  CardMedia,
} from "@mui/material";
import Grid from "@mui/material/Grid";
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import SourceIcon from '@mui/icons-material/Source';
import Link from "next/link";

interface ViewParams {
  category: string;
  slug: string;
}

export default function ViewPage({ params }: { params: Promise<ViewParams> }) {
  const theme = useTheme();
  const { category, slug } = use(params);
  const [article, setArticle] = useState<any>(null);
  const [relatedArticles, setRelatedArticles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetails = async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/news-cache?category=${category}`);
        const data = await res.json();

        const foundIndex = data.articles?.findIndex((a: any) => a.slug === slug);

        if (foundIndex === -1) {
          setArticle(null);
          return;
        }

        setArticle({
          title: data.titles?.[foundIndex],
          description: data.descriptions?.[foundIndex],
          image: data.images?.[foundIndex]?.publicUrl,
          url: data.articles?.[foundIndex]?.url,
          publishedAt: data.articles?.[foundIndex]?.publishedAt,
          source: data.articles?.[foundIndex]?.source,
        });

        // Get related articles (exclude current article)
        const related = data.articles
          ?.map((art: any, idx: number) => ({
            title: data.titles?.[idx],
            image: data.images?.[idx]?.publicUrl,
            slug: art.slug,
            publishedAt: art.publishedAt,
          }))
          .filter((art: any) => art.slug !== slug)
          .slice(0, 5);

        setRelatedArticles(related || []);
      } catch (error) {
        console.error('Error fetching article:', error);
        setArticle(null);
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [category, slug]);

  if (loading) {
    return (
      <Box sx={{ backgroundColor: theme.palette.background.default, minHeight: "100vh", py: 4 }}>
        <Container maxWidth="xl">
          <Grid container spacing={4}>
            <Grid size={{ xs: 12, lg: 8 }}>
              <Card>
                <CardContent>
                  <Skeleton variant="text" height={60} sx={{ mb: 2 }} />
                  <Skeleton variant="rectangular" height={400} sx={{ mb: 3, borderRadius: 2 }} />
                  <Skeleton variant="text" height={20} sx={{ mb: 1 }} />
                  <Skeleton variant="text" height={20} sx={{ mb: 1 }} />
                  <Skeleton variant="text" height={20} width="60%" />
                </CardContent>
              </Card>
            </Grid>
            <Grid size={{ xs: 12, lg: 4 }}>
              <Skeleton variant="rectangular" height={600} sx={{ borderRadius: 2 }} />
            </Grid>
          </Grid>
        </Container>
      </Box>
    );
  }

  if (!article) {
    return (
      <Container maxWidth="md" sx={{ py: 8, textAlign: 'center' }}>
        <Typography variant="h5" color="text.secondary" gutterBottom>
          Article not found
        </Typography>
        <Typography variant="body1" color="text.secondary">
          The article you're looking for doesn't exist or has been removed.
        </Typography>
      </Container>
    );
  }

  return (
    <Box sx={{ backgroundColor: theme.palette.background.default, minHeight: "100vh", py: 4 }}>
      <Container maxWidth="xl">
        <Grid container spacing={4}>
          {/* Main Content - 70% */}
          <Grid size={{ xs: 12, lg: 8 }}>
            <Box sx={{ mb: 3 }}>
              <Chip 
                label={category.toUpperCase()} 
                color="primary" 
                size="small"
                sx={{ mb: 2 }}
              />
            </Box>

            <Card>
              <CardContent sx={{ p: { xs: 3, md: 5 } }}>
                <Typography
                  variant="h3"
                  component="h1"
                  sx={{ 
                    fontWeight: 700, 
                    mb: 3, 
                    lineHeight: 1.2,
                    color: theme.palette.text.primary,
                    fontSize: { xs: '1.75rem', md: '2.5rem' },
                  }}
                >
                  {article.title}
                </Typography>

                <Box sx={{ 
                  display: 'flex', 
                  flexWrap: 'wrap',
                  gap: 2,
                  mb: 4,
                  pb: 3,
                  borderBottom: 1,
                  borderColor: 'divider',
                }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <SourceIcon fontSize="small" sx={{ color: theme.palette.primary.main }} />
                    <Typography variant="body2" color="text.secondary">
                      {article.source?.name || "Unknown"}
                    </Typography>
                  </Box>

                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <AccessTimeIcon fontSize="small" sx={{ color: theme.palette.primary.main }} />
                    <Typography variant="body2" color="text.secondary">
                      {new Date(article.publishedAt).toLocaleDateString('en-US', { 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </Typography>
                  </Box>
                </Box>

                {article.image && (
                  <Box
                    sx={{
                      width: "100%",
                      borderRadius: 2,
                      overflow: "hidden",
                      mb: 4,
                      border: 1,
                      borderColor: 'divider',
                      backgroundColor: '#f5f5f5',
                    }}
                  >
                    <Box
                      component="img"
                      src={article.image}
                      alt={article.title}
                      sx={{
                        width: "100%",
                        height: "auto",
                        maxHeight: 500,
                        objectFit: "contain",
                        display: "block",
                      }}
                    />
                  </Box>
                )}

                <Typography 
                  variant="body1" 
                  sx={{ 
                    mb: 4, 
                    lineHeight: 1.8,
                    fontSize: '1.125rem',
                    color: theme.palette.text.primary,
                  }}
                >
                  {article.description}
                </Typography>

                <Divider sx={{ my: 4 }} />

                <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                  <Button
                    variant="contained"
                    size="large"
                    href={article.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    endIcon={<OpenInNewIcon />}
                    sx={{
                      fontWeight: 600,
                      textTransform: 'none',
                      px: 4,
                      py: 1.5,
                      fontSize: '1rem',
                    }}
                  >
                    Read Full Article on {article.source?.name || "Source"}
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          {/* Sidebar - 30% */}
          <Grid size={{ xs: 12, lg: 4 }}>
            <Card sx={{ position: "sticky", top: 80 }}>
              <CardContent sx={{ p: 3 }}>
                <Typography 
                  variant="h6" 
                  sx={{ 
                    fontWeight: 700,
                    mb: 3,
                    color: theme.palette.text.primary,
                  }}
                >
                  More from {category.charAt(0).toUpperCase() + category.slice(1)}
                </Typography>
                <Divider sx={{ mb: 3 }} />

                {relatedArticles.length > 0 ? (
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                    {relatedArticles.map((related, idx) => (
                      <Link
                        key={idx}
                        href={`/view/${category}/${related.slug}`}
                        style={{ textDecoration: "none" }}
                      >
                        <Box
                          sx={{
                            cursor: "pointer",
                            "&:hover": {
                              "& .related-title": {
                                color: theme.palette.primary.main,
                              },
                              "& .related-image": {
                                transform: "scale(1.05)",
                              }
                            }
                          }}
                        >
                          <Box sx={{ display: "flex", gap: 2 }}>
                            {related.image && (
                              <Box
                                sx={{
                                  width: 100,
                                  height: 100,
                                  flexShrink: 0,
                                  borderRadius: 1,
                                  overflow: "hidden",
                                  backgroundColor: '#f5f5f5',
                                }}
                              >
                                <CardMedia
                                  component="img"
                                  image={related.image}
                                  alt={related.title}
                                  className="related-image"
                                  sx={{
                                    width: "100%",
                                    height: "100%",
                                    objectFit: "cover",
                                    transition: "transform 0.3s ease",
                                  }}
                                />
                              </Box>
                            )}
                            <Box sx={{ flex: 1, minWidth: 0 }}>
                              <Typography
                                className="related-title"
                                variant="body2"
                                sx={{
                                  fontWeight: 600,
                                  lineHeight: 1.4,
                                  mb: 1,
                                  display: "-webkit-box",
                                  WebkitLineClamp: 3,
                                  WebkitBoxOrient: "vertical",
                                  overflow: "hidden",
                                  color: theme.palette.text.primary,
                                  transition: "color 0.2s",
                                }}
                              >
                                {related.title}
                              </Typography>
                              <Typography variant="caption" color="text.secondary">
                                {new Date(related.publishedAt).toLocaleDateString('en-US', { 
                                  month: 'short', 
                                  day: 'numeric' 
                                })}
                              </Typography>
                            </Box>
                          </Box>
                          {idx < relatedArticles.length - 1 && <Divider sx={{ mt: 3 }} />}
                        </Box>
                      </Link>
                    ))}
                  </Box>
                ) : (
                  <Typography variant="body2" color="text.secondary">
                    No related articles available
                  </Typography>
                )}

                <Divider sx={{ my: 3 }} />

                <Link href={`/${category}`} style={{ textDecoration: "none" }}>
                  <Button
                    variant="outlined"
                    fullWidth
                    sx={{
                      textTransform: 'none',
                      fontWeight: 600,
                    }}
                  >
                    View All {category.charAt(0).toUpperCase() + category.slice(1)} News
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
