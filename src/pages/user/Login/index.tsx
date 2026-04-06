import Button from "@mui/material/Button"
import { CircularProgress, Paper, Typography, useMediaQuery, useTheme } from "@mui/material";

import ArrowForward from '@mui/icons-material/ArrowForward';
import LoginBackground from '@/assets/login5.gif';
import { useCallback, useState } from "react";
import WikipediaIcon from "@/components/WikipediaIcon";
import LottieWrapper from "@/components/LottieWrapper";
import { translationLink, useTranslation } from "@root/i18n/client";
import { Trans } from "react-i18next";
import { fetchAPIFromBackendSingleWithErrorHandling } from "@/api";
import { useNavigate } from "react-router-dom";

interface RedirectResponse {
    redirect: string;
}

const LoginComponent = ({ }: { isMobile: boolean }) => {
    const searchParams = new URLSearchParams(window.location.search);
    const next = searchParams.get('next');
    const pathName = searchParams.get('pathName') || '/user/login';
    const [clicked, setClicked] = useState(false);
    const [error, setError] = useState<Error | null>(null);
    const { t } = useTranslation();
    const theme = useTheme();
    const navigate = useNavigate();

    const loginInitiateActionClient = useCallback(async () => {
        setError(null);
        setClicked(true);
        try {
            const qs = `?next=${next || '/'}`
            console.log('Fetching login initiation from:', pathName + qs);

            const res = await fetchAPIFromBackendSingleWithErrorHandling<RedirectResponse>(pathName + qs, {
                cache: 'no-cache',
                credentials: 'include',
                redirect: 'manual',
            });

            if ('detail' in res) {
                throw new Error(res.detail);
            }

            const redirectResponse = res.data as RedirectResponse;
            const location = redirectResponse.redirect;

            if (!location) {
                throw new Error('No redirect URI provided');
            }

            navigate(location);
        } catch (e) {
            setError(e as Error);
        } finally {
            setClicked(false);
        }
    }, [navigate, next, pathName]);

    return (
        <Paper sx={{
            padding: 2,
            ml: { xs: 0, sm: 'auto' },
            mr: 0,
            textAlign: 'center',
            height: '100%',
            position: 'fixed',
            right: 0,
            left: { xs: 0 },
            zIndex: 2,
            backdropFilter: 'blur(10px)',
            boxShadow: theme.palette.mode === 'dark'
                ? '0 8px 32px rgba(0, 0, 0, 0.4)'
                : '0 8px 32px rgba(0, 0, 0, 0.1)',
            width: {
                xs: '100%',
                sm: '70%',
                md: '50%',
                lg: '40%',
                xl: '40%'
            },
            borderRadius: { xs: 0 },
            boxSizing: 'border-box',
            overflowY: 'auto',
        }}>

            <img src='/logo.svg' alt="Logo" width={100} height={100} style={{ margin: 'auto', display: 'block' }} />

            <LottieWrapper src='/lottie/login-required.lottie' loop={true} />

            <Typography variant="h5" sx={{ mb: 2 }}>
                {t('login.title')}
            </Typography>

            {/* ✅ FIXED ERROR UI */}
            {error && (
                <div className="bg-red-100 text-red-700 p-3 rounded-md text-sm mb-2">
                    ⚠️ {error.message.includes("500")
                        ? "Server error. Please try again later."
                        : error.message}
                </div>
            )}

            <Typography variant="body1" sx={{ mb: 2 }}>
                <Trans
                    i18nKey={'settings.helpTranslation'}
                    t={t}
                    components={[<a
                        key="1"
                        href={translationLink}
                        style={{
                            textDecoration: 'none',
                            color: theme.palette.mode === 'dark'
                                ? theme.palette.primary.light
                                : theme.palette.primary.main,
                        }}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        {t('settings.translatewiki')}
                    </a>]}
                />
            </Typography>

            <Button
                onClick={loginInitiateActionClient}
                variant="contained"
                color="primary"
                sx={{
                    mt: 2,
                    borderRadius: 10,
                    p: 1,
                    px: 2,
                    mb: 3
                }}
                disabled={clicked}
                startIcon={<WikipediaIcon />}
                endIcon={!clicked && <ArrowForward />}
            >
              {clicked ? "Redirecting..." : t('login.loginWithWikimedia')}
{clicked && <CircularProgress size={20} sx={{ ml: 1 }} />}
            </Button>

            <Typography variant="body1" sx={{ mt: 2 }}>
                <Trans
                    i18nKey={'login.loginDisclaimer'}
                    t={t}
                    components={[
                        <a key="terms" href="/policy/terms">Terms of Service</a>,
                        <a key="privacy" href="/policy/privacy">Privacy Policy</a>
                    ]}
                />
            </Typography>

            {next && (
                <>
                    <Typography variant="body2" sx={{ mt: 2 }}>
                        {t('login.afterLoginRedirect')}
                    </Typography>
                    <Typography variant="body2" sx={{ mt: 2 }}>
                        {next}
                    </Typography>
                </>
            )}

        </Paper>
    )
}

const LoginPage = () => {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

    return (
        <Paper sx={{
            backgroundImage: `url(${LoginBackground})`,
            backgroundSize: {
                xs: '100% auto',
                sm: '60% auto',
            },
            backgroundRepeat: 'no-repeat',
            backgroundPositionY: 'center',
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            width: '100%',
            height: '100%',
            p: 0,
            m: 0,
            border: 0,
            filter: theme.palette.mode === 'dark' ? 'brightness(0.7)' : 'none',
        }}>
            <LoginComponent isMobile={isMobile} />
        </Paper>
    )
}

export default LoginPage;