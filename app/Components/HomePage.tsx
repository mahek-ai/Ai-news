"use client";

import { Box, Container } from "@mui/material";
import Grid from "@mui/material/Grid";
import NewsCardGenerator from "./NewsCardGenerator";
import CategorySection from "./CategorySection";

export default function HomePage() {
  const categories = [
    { key: "technology", name: "Technology" },
    { key: "business", name: "Business" },
    { key: "sports", name: "Sports" },
    { key: "entertainment", name: "Entertainment" },
    { key: "health", name: "Health" },
    { key: "science", name: "Science" },
  ];

  return (
    <Box>
      {/* General News Section */}
      <NewsCardGenerator category="general" />

      {/* Category-wise News Sections in 2 Columns */}
      <Box sx={{ backgroundColor: "#f8f9fa", py: 6 }}>
        <Container maxWidth="xl">
          <Grid container spacing={4}>
            {categories.map((cat) => (
              <Grid size={{ xs: 12, lg: 6 }} key={cat.key}>
                <CategorySection category={cat.key} displayName={cat.name} />
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
    </Box>
  );
}
