import React from "react";
import { Box, Typography, Avatar, Container, Paper, Grid } from "@mui/material";
import { styled } from "@mui/system";
import { MdEmail, MdPhone } from "react-icons/md";

const BannerContainer = styled(Paper)(({ theme }) => ({
  background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
  padding: "32px 20px",
  borderRadius: "16px",
  boxShadow: "0 10px 40px rgba(0, 0, 0, 0.2)",
  marginTop: "24px",
  marginBottom: "24px",
  position: "relative",
  overflow: "hidden",
  [theme.breakpoints.down("sm")]: {
    padding: "24px 16px",
    borderRadius: "12px",
    marginTop: "16px",
    marginBottom: "16px",
  },
  "&::before": {
    content: '""',
    position: "absolute",
    top: "-50%",
    right: "-50%",
    width: "200%",
    height: "200%",
    background: "radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)",
    pointerEvents: "none",
  },
}));

const ContentWrapper = styled(Box)(() => ({
  width: "100%",
  position: "relative",
  zIndex: 1,
}));

const StyledAvatar = styled(Avatar)(({ theme }) => ({
  width: "100px",
  height: "100px",
  border: "4px solid rgba(255, 255, 255, 0.3)",
  boxShadow: "0 8px 24px rgba(0, 0, 0, 0.3)",
  transition: "transform 0.3s ease",
  [theme.breakpoints.down("sm")]: {
    width: "72px",
    height: "72px",
    border: "3px solid rgba(255, 255, 255, 0.3)",
  },
  "&:hover": {
    transform: "scale(1.05)",
  },
}));

const HeadingText = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontWeight: 700,
  fontSize: "32px",
  textAlign: "center",
  textShadow: "0 2px 10px rgba(0, 0, 0, 0.2)",
  letterSpacing: "0.5px",
  lineHeight: 1.2,
  [theme.breakpoints.down("sm")]: {
    fontSize: "22px",
  },
}));

const ContactItem = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "12px",
  backgroundColor: "rgba(255, 255, 255, 0.15)",
  padding: "14px 18px",
  borderRadius: "12px",
  backdropFilter: "blur(10px)",
  border: "1px solid rgba(255, 255, 255, 0.2)",
  transition: "all 0.3s ease",
  cursor: "pointer",
  width: "100%",
  minHeight: "60px",
  boxSizing: "border-box",
  [theme.breakpoints.down("sm")]: {
    padding: "12px 14px",
    justifyContent: "flex-start",
  },
  "&:hover": {
    backgroundColor: "rgba(255, 255, 255, 0.25)",
    transform: "translateY(-2px)",
    boxShadow: "0 8px 20px rgba(0, 0, 0, 0.3)",
  },
}));

const IconWrapper = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  width: "40px",
  height: "40px",
  minWidth: "40px",
  borderRadius: "50%",
  backgroundColor: "rgba(255, 255, 255, 0.2)",
  color: "#ffffff",
  fontSize: "20px",
  [theme.breakpoints.down("sm")]: {
    width: "36px",
    height: "36px",
    minWidth: "36px",
    fontSize: "18px",
  },
}));

const ContactText = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontSize: "16px",
  fontWeight: 500,
  letterSpacing: "0.3px",
  overflowWrap: "anywhere",
  wordBreak: "break-word",
  lineHeight: 1.4,
  [theme.breakpoints.down("sm")]: {
    fontSize: "14px",
  },
}));

const LinkWrapper = styled("a")(() => ({
  textDecoration: "none",
  width: "100%",
  display: "block",
}));

const CallToActionBanner = () => {
  return (
    <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3 } }}>
      <BannerContainer elevation={6}>
        <ContentWrapper>
          <Grid
            container
            spacing={{ xs: 2, sm: 3 }}
            alignItems="center"
            justifyContent="center"
          >
            <Grid
              size={{ xs: 12, sm: 12, md: 2 }}
              sx={{ display: "flex", justifyContent: "center" }}
            >
              <StyledAvatar
                src={require("../images/DSC03588.jpg")}
                alt="Phil MacLeod"
              />
            </Grid>

            <Grid
              size={{ xs: 12, sm: 12, md: 4 }}
              sx={{ display: "flex", justifyContent: "center" }}
            >
              <HeadingText variant="h3">
                Any queries? Just call or email me!
              </HeadingText>
            </Grid>


            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <ContactItem
                onClick={() => {
                  window.location.href = "mailto:retreats@thought-reader.co.uk";
                }}
                tabIndex={0}
                role="button"
                aria-label="Send email to retreats@thought-reader.co.uk"
                sx={{ cursor: "pointer" }}
              >
                <IconWrapper>
                  <MdEmail />
                </IconWrapper>
                <ContactText>retreats@thought-reader.co.uk</ContactText>
              </ContactItem>
            </Grid>

            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <LinkWrapper href="tel:+447394168872">
                <ContactItem>
                  <IconWrapper>
                    <MdPhone />
                  </IconWrapper>
                  <ContactText>+44 (0) 7394 168872</ContactText>
                </ContactItem>
              </LinkWrapper>
            </Grid>
          </Grid>
        </ContentWrapper>
      </BannerContainer>
    </Container>
  );
};

export default CallToActionBanner;