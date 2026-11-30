import os
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent

# =====================================================
# PRODUCTION vs DEVELOPMENT auto-detect
# Set RENDER=true as env var on Render.com
# =====================================================
IS_PRODUCTION = os.environ.get('RENDER', '') == 'true'

SECRET_KEY = os.environ.get('DJANGO_SECRET_KEY', 'django-insecure-p3=-tuw-v2bfxjb%v(ts)k3q)!0$k4vjjk87=+*_5ztzlzin31')

DEBUG = os.environ.get('DJANGO_DEBUG', '') == 'true' or not IS_PRODUCTION

# In production, set ALLOWED_HOSTS via env var; locally allow everything
ALLOWED_HOSTS = []
if IS_PRODUCTION:
    RENDER_EXTERNAL_HOSTNAME = os.environ.get('RENDER_EXTERNAL_HOSTNAME')
    if RENDER_EXTERNAL_HOSTNAME:
        ALLOWED_HOSTS.append(RENDER_EXTERNAL_HOSTNAME)
    # Add your custom domain if any
    extra_hosts = os.environ.get('ALLOWED_HOSTS', '')
    if extra_hosts:
        ALLOWED_HOSTS.extend(extra_hosts.split(','))
else:
    ALLOWED_HOSTS = ['*']

INSTALLED_APPS = [
    'django.contrib.admin',
    'django.contrib.auth',
    'django.contrib.contenttypes',
    'django.contrib.sessions',
    'django.contrib.messages',
    'django.contrib.staticfiles',
    # Third party
    'corsheaders',
    'rest_framework',
    'rest_framework.authtoken',
    # Local
    'api',
]

MIDDLEWARE = [
    'corsheaders.middleware.CorsMiddleware',
    'django.middleware.security.SecurityMiddleware',
    'whitenoise.middleware.WhiteNoiseMiddleware',   # <-- serves static files in production
    'django.contrib.sessions.middleware.SessionMiddleware',
    'django.middleware.common.CommonMiddleware',
    'django.middleware.csrf.CsrfViewMiddleware',
    'django.contrib.auth.middleware.AuthenticationMiddleware',
    'django.contrib.messages.middleware.MessageMiddleware',
    'django.middleware.clickjacking.XFrameOptionsMiddleware',
]

ROOT_URLCONF = 'config.urls'

TEMPLATES = [
    {
        'BACKEND': 'django.template.backends.django.DjangoTemplates',
        'DIRS': [],
        'APP_DIRS': True,
        'OPTIONS': {
            'context_processors': [
                'django.template.context_processors.request',
                'django.contrib.auth.context_processors.auth',
                'django.contrib.messages.context_processors.messages',
            ],
        },
    },
]

WSGI_APPLICATION = 'config.wsgi.application'

# =====================================================
# DATABASE
# Uses SQLite locally; still SQLite on Render free tier
# (Render free tier doesn't include Postgres, but
#  SQLite works fine for a student demo project)
# =====================================================
DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.sqlite3',
        'NAME': BASE_DIR / 'db.sqlite3',
    }
}

AUTH_PASSWORD_VALIDATORS = [
    {
        'NAME': 'django.contrib.auth.password_validation.MinimumLengthValidator',
        'OPTIONS': {
            'min_length': 4,
        }
    },
]

LANGUAGE_CODE = 'en-us'
TIME_ZONE = 'Asia/Kolkata'
USE_I18N = True
USE_TZ = True

# =====================================================
# STATIC & MEDIA FILES
# WhiteNoise serves static files efficiently in production
# =====================================================
STATIC_URL = 'static/'
STATIC_ROOT = BASE_DIR / 'staticfiles'
STORAGES = {
    'staticfiles': {
        'BACKEND': 'whitenoise.storage.CompressedManifestStaticFilesStorage',
    },
}

MEDIA_URL = '/media/'
MEDIA_ROOT = BASE_DIR / 'media'

# =====================================================
# DJANGO REST FRAMEWORK
# =====================================================
REST_FRAMEWORK = {
    'DEFAULT_AUTHENTICATION_CLASSES': [
        'rest_framework.authentication.TokenAuthentication',
        'rest_framework.authentication.SessionAuthentication',
    ],
    'DEFAULT_PERMISSION_CLASSES': [
        'rest_framework.permissions.AllowAny',
    ],
}

# =====================================================
# CORS — Allow your Vercel frontend domain
# =====================================================
CORS_ALLOW_CREDENTIALS = True

if IS_PRODUCTION:
    # Restrict to your actual frontend domain in production
    FRONTEND_URL = os.environ.get('FRONTEND_URL', '')
    if FRONTEND_URL:
        CORS_ALLOWED_ORIGINS = [FRONTEND_URL]
    else:
        CORS_ALLOW_ALL_ORIGINS = True  # fallback for initial deploy
else:
    CORS_ALLOW_ALL_ORIGINS = True  # Allow everything locally

DEFAULT_AUTO_FIELD = 'django.db.models.BigAutoField'

LOGGING = {
    'version': 1,
    'disable_existing_loggers': False,
    'handlers': {
        'console': {'class': 'logging.StreamHandler'},
    },
    'root': {'handlers': ['console'], 'level': 'INFO'},
    'loggers': {
        'django.request': {
            'handlers': ['console'],
            'level': 'ERROR',
            'propagate': False,
        },
    },
}
