# v2cskillkart Backend (Django REST API)

## Render.com Deployment Configuration

### Service Type: Web Service
### Build Command: `./build.sh`
### Start Command: `gunicorn config.wsgi:application`

### Environment Variables to set on Render dashboard:
# RENDER=true
# DJANGO_SECRET_KEY=your-random-secret-key-here
# FRONTEND_URL=https://your-frontend.vercel.app
# PYTHON_VERSION=3.12.0
